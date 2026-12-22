# Customers cancel their own booking

Status: Draft
Date: 2026-12-22

## Summary
Signed-in customers can cancel one of their own upcoming bookings from "My bookings", without contacting the studio. They get a full refund up to 48 hours before the class and nothing after that, as the studio's booking terms already say. The freed place is offered to the waiting list.

## Success
- A customer can cancel without staff doing anything.
- The refund always matches the 48-hour rule and is never paid twice.
- Every cancellation frees the place and notifies the first person waiting, if there is one.

## Scope
**First version**
- Cancel one booking at a time from "My bookings", with a confirmation step.
- Automatic card refund, confirmation email, waiting-list email.

**Out of scope**
- Staff cancelling a booking for a customer (idea).
- Moving a booking to another class, or credit for a future class (idea).
- Undoing a cancellation (idea).
- Changes to how the waiting list works, or to how staff cancel a whole class beyond the double-refund protection in R6.

## Main flows
### F1. Cancel a booking
1. The customer opens "My bookings" and chooses "Cancel" on an upcoming booking.
2. A confirmation page shows the class, its start time in Europe/Paris, and the exact refund: the amount, or a clear statement that nothing will be refunded.
3. They confirm, or go back with nothing changed.
4. They return to "My bookings", which shows a success message with the refund amount and the booking greyed out.

## Requirements
### R1. Only a customer's own, upcoming, active bookings can be cancelled
- [ ] Given an active booking for a class that has not started, when its owner opens "My bookings", then it has a "Cancel" action.
- [ ] Given a booking that is cancelled, or whose class has started or been cancelled, then it has no "Cancel" action, and a direct request changes nothing.
- [ ] Given a booking that belongs to someone else, when a user requests its cancellation, then they get "not found" and nothing changes. This includes staff (A1).
- [ ] Given a visitor who is not signed in, when they request a cancellation, then they are sent to `/login`.
- [ ] Opening a link never cancels anything; only confirming does.

### R2. The refund follows the 48-hour rule
- [ ] Given 48 hours or more until the class starts, when the customer confirms, then everything they paid and have not already had refunded goes back to their card.
- [ ] Given less than 48 hours, when they confirm, then, unless R6 applies, the booking is cancelled and no refund is made.
- [ ] Given a confirmation page that promised a refund, when the customer confirms after the 48-hour limit has passed, then nothing is cancelled and the page is shown again with the new terms.
- [ ] Given nothing left to refund, such as a free booking, when they confirm, then the booking is cancelled without calling Stripe.

### R3. A cancellation is recorded once
- [ ] Given a successful cancellation, then `bookings.cancelled_at` is set, the row is kept, and `audit_log` has one `booking.cancel` entry with the customer as actor and `booking:<id>` as target.
- [ ] Given a double click or two open tabs, when both confirm, then there is one refund, `refunded_cents` rises once, and there is one audit entry, one confirmation email and one waiting-list notification.

### R4. The freed place is offered to the waiting list
- [ ] Given people waiting, when a booking is cancelled, with or without a refund, then `notifyNext` is called once for that class.

### R5. The customer gets a confirmation email (A2)
- [ ] Given a successful cancellation, then an email is queued to the customer with the class, its start time in Europe/Paris and the amount refunded, or that there was no refund.

### R6. Money is never refunded twice, and a retry works
- [ ] Given a customer who confirmed at least 48 hours ahead but whose refund failed or was interrupted, when they try again before the class starts, then they still get the full refund, even if the limit has since passed (A6).
- [ ] Given Stripe already made the refund, when the customer tries again, then the booking is cancelled without another refund, and the page and email show the amount that was returned.
- [ ] Given a refund that Stripe refused, when the customer tries again, then Stripe is really asked again and does not just repeat its earlier answer.
- [ ] Given a customer and staff cancelling at the same time, then the customer is refunded no more than they paid, `refunded_cents` matches what Stripe returned, and the other customers in the class still get their refunds and emails.

## Data and integrations
A new migration may add what is needed to remember, before Stripe is called, that a customer confirmed and which refund they were promised. No other data changes. Uses `bookings`, `audit_log`, `mail_queue` and `waitlist`.

Stripe makes the refund through `services/payments.js`. If it is unavailable, see below.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| Stripe refuses the refund or cannot be reached | The booking stays active, the place is not freed, and no email is sent. The customer sees that the cancellation did not go through and can try again (A3). |
| A paid booking has no Stripe payment, for example paid in cash | It cannot be cancelled online while a refund is due. The customer is told to contact the studio (A5). |
| Staff cancel the class after a customer cancelled late | That customer still gets no refund (A4). |

## Constraints
- Follow the README conventions. The cancellation logic goes in `src/services`.
- The existing `refund` adds to `refunded_cents` on every call, even when Stripe treats the call as a repeat, and `cancelClass` refunds `paid_cents` without rechecking the booking. Both may be changed as far as R3 and R6 require; otherwise staff cancellation keeps working as it does now.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: customers can cancel their own booking | |
| D2 | Full refund to the card up to 48 hours before the class | Existing booking terms |
| D3 | Later than that, they can still cancel until the class starts, with no refund | Existing booking terms |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Staff cannot cancel a customer's booking with this feature | The request is about customers' own bookings | Needs a staff page and a refund rule for staff |
| A2 | The customer gets a confirmation email | Staff cancellations already send one | Drop R5 |
| A3 | If the refund fails, the booking is not cancelled | Customers never lose both their place and their money | Cancel at once, and add a way to retry or follow up failed refunds |
| A4 | A late cancellation stays unrefunded even if staff later cancel the class | Current class cancellation skips bookings already cancelled | Class cancellation must also refund late cancellers |
| A5 | Paid bookings without a Stripe payment are rare or do not exist | The code only refunds through Stripe | Needs a way for staff to see and pay back those refunds |
| A6 | Confirming in time counts, even if our refund fails and the retry is late | The failure is not the customer's fault | A late retry gets no refund |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | Where are the page templates, sign-in, booking creation and email worker? They are not in this project folder. | Whoever maintains the code | Steps 3 and 4, and release | Build and test steps 1 and 2, then stop and ask. Do not invent replacements for the missing parts, and do not release. |

## Build order
1. Cancellation service: eligibility, 48-hour rule, refund, record, audit, double-refund protection (R1, R2, R3, R6). Check: tests with an in-memory database and a fake Stripe cover both sides of 48 hours, a failed refund, a retry after a crash, two simultaneous confirmations, and staff cancelling the class at the same moment.
2. Queue the emails and notify the waiting list (R4, R5). Check: tests show one queued email each, and none after a failed refund.
3. "Cancel" action, confirmation page and result message (R1, R2, F1). Check: cancel one booking on each side of the limit in the browser with Stripe in test mode.
4. Confirmation email template (R5), and make sure booking creation does not count cancelled bookings towards capacity; if it does, fix that before release (R4). Check: the email arrives with the right amount, and the freed place in a full class can be booked.
