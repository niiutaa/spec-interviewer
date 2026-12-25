# Customers cancel their own booking

Status: Approved (2026-12-25)
Date: 2026-12-25

## Summary
Customers of the pottery studio can cancel a class they booked, from "My bookings", without contacting staff. The published terms apply automatically: full refund up to 48 hours before the class, nothing after. The freed place is offered to the first person on the waitlist.

## Success
- A customer can cancel an upcoming booking with no staff involvement.
- Every refund matches the terms: the full amount or nothing, never twice.

## Scope
**First version**
- Cancelling one's own booking from "My bookings", with a confirmation step
- Automatic refund to the original payment
- Telling the first person on the waitlist

**Out of scope**
- Cancelling on a customer's behalf by staff (idea)
- Confirmation email to the customer, or a notice to staff (idea)
- Moving a booking to another class, or credit instead of money (idea)
- Changes to how the waitlist chooses or books people

## Main flows
### F1. Cancel a booking
1. The customer opens "My bookings" and chooses Cancel on an upcoming booking.
2. They see the class, its time and what they will get back.
3. They confirm.
4. Any refund due is made, then the booking is cancelled.
5. The first person on the waitlist is told a place is free.
6. The customer returns to "My bookings", sees the booking greyed out, and reads what was refunded.

## Requirements
### R1. Customers can cancel only their own upcoming bookings
- [ ] Cancel is offered on a booking only if it is not cancelled, its class is not cancelled and its class has not started.
- [ ] When a request breaks one of those conditions, nothing changes and the customer is told why.
- [ ] When someone requests another person's booking, they get the same "not found" answer as for a booking that does not exist. This includes staff.
- [ ] When someone is not signed in, they are sent to the login page and nothing is cancelled.

### R2. The customer sees the consequences before confirming
- [ ] Given 48 hours or more remain, the confirmation shows the exact refund in euros and the time until which it applies, in Europe/Paris time.
- [ ] Given less than 48 hours remain, the confirmation says that no money will be returned, unless the customer already confirmed in time (R3).
- [ ] Opening a link or the confirmation page never cancels anything; only confirming does.
- [ ] Given a refund was shown but the deadline passed before the customer confirmed, nothing is cancelled and the confirmation is shown again with the new terms.

### R3. The refund follows the 48-hour rule
- [ ] When the cancellation is confirmed 48 hours or more before the start, everything paid and not yet refunded goes back to the original payment.
- [ ] When it is first confirmed later than that, the booking is cancelled and no refund is made.
- [ ] Given the customer confirmed in time but the attempt failed, when they try again before the class starts, they still get the full refund (A1). The time of the first confirmation is therefore written to `audit_log` before Stripe is contacted.
- [ ] When nothing was paid, the booking is cancelled without contacting Stripe.
- [ ] However often or simultaneously a booking is cancelled, by the customer or through a class cancellation, it is refunded once and `refunded_cents` never exceeds `paid_cents`.

### R4. A cancellation frees the place
- [ ] The booking keeps its row, gets `cancelled_at`, and no longer counts towards the class capacity.
- [ ] The first person on the waitlist not yet told gets the existing `place-free` email, once per cancelled booking, also after the 48-hour deadline.
- [ ] One `audit_log` entry records the completed cancellation: the customer, the booking and the time.

## Data and integrations
No new tables or columns: `bookings` already has `cancelled_at` and `refunded_cents`.

Stripe makes the refunds; see the next section for when it fails.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| Stripe refuses or does not answer | The booking stays active, the place is not freed and nobody is told. The customer is asked to try again (A1). |
| Stripe refunded, but the app stopped before cancelling the booking | Trying again, even after the deadline, finishes the cancellation without a second refund and shows the refund already made. |
| The customer confirms twice | The second request reports that the booking is already cancelled. No second refund, email or audit entry. |
| Staff cancel the class while the customer is cancelling | The class cancellation wins: the customer gets the full refund, whatever the time. |

## Constraints
- Follow the conventions in the README.
- Reuse `refund`, `notifyNext` and `audit`. Change `refund` and `cancelClass` only as far as R3 and the class-cancellation row above require.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: customers cancel their own booking | |
| D2 | Full refund up to 48 hours before the class, nothing after | The published booking terms say so |
| D3 | After the deadline, customers can still cancel without a refund until the class starts | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | If the refund fails, the booking stays active and the customer must try again; their first on-time confirmation keeps the right to the refund | Nobody loses their place or their money because of a technical failure | Cancel at once and retry the refund in the background, or judge each attempt by its own time |
| A2 | A customer who cancelled late gets nothing if staff later cancel the whole class | Class cancellation already skips cancelled bookings | Class cancellation must also refund late cancellations |
| A3 | The rule also covers bookings made before this feature is released | The terms already applied to them | Store which rule each booking falls under |
| A4 | A cancellation cannot be undone; the customer books again if places remain | The place may already have been offered to someone | Add an undo period and delay the waitlist email |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | Does consumer law allow "no refund after 48 hours" as the terms word it, including in the case of A2? | A lawyer or consumer-law adviser | Release, not the build | The published terms apply as written |
| Q2 | Where are the page templates, the sign-in code and the code that makes bookings? They are not in this project folder. | The studio's developer | Step 3, and checking that cancelled bookings no longer count towards capacity | Steps 1 and 2 can be built and tested |

## Build order
1. Cancellation service with the 48-hour rule, refund and failure handling (R3, R1). Check: tests at exactly 48 hours, one second less, after the start, with a Stripe call that fails before the deadline and is retried after it, and with two simultaneous requests.
2. Freeing the place, waitlist email and audit entry (R4). Check: a test with two people waiting shows that only the first is told, once.
3. Cancel button, confirmation and result on "My bookings" (R1, R2). Check: cancel one booking before the deadline and one after it, using Stripe test mode, and compare the messages with the refunds made.
