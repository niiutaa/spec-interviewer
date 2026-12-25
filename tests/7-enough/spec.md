# Dog grooming booking page

Status: Draft
Date: 2026-12-25

## Summary
A small website where dog owners see a grooming business's services and book an appointment. It comes with a private online diary for the groomer, which replaces the paper one. One groomer works alone at a fixed place, so only one appointment can happen at a time.

## Success
- A dog owner can book from a phone without contacting the groomer (A1).
- Appointments overlap only if the groomer chooses it.
- The groomer runs every appointment, including phone bookings, from the online diary.

## Scope
**First version**
- Public page with business details and booking
- Private diary and settings for the groomer
- Emails to the customer and the groomer about bookings

**Out of scope**
- Online payment or deposits (Q3)
- Several groomers, or visits to customers' homes
- Customer accounts (A2)
- Ideas: text-message reminders, repeat bookings, photo gallery, waiting list

## Main flows
### F1. A customer books
1. The customer opens the page and picks a service and their dog's size.
2. They pick a free day and time.
3. They enter their own and their dog's details and confirm.
4. They see a confirmation, and both they and the groomer get an email.

### F2. A customer cancels
1. The customer opens the link in their confirmation email.
2. They confirm the cancellation, and the time becomes free.

### F3. The groomer runs the diary
1. The groomer signs in and sees the day's appointments.
2. They add a phone booking, change or cancel an appointment, or block time off.

### F4. The groomer moves off paper
1. The groomer enters services, prices, durations, working hours and page details.
2. They copy future appointments from the paper diary.
3. They switch online booking on.

## Requirements
### R1. The public page tells customers what they need before booking
- [ ] It shows every active service with its price and duration per dog size, what each size means, opening hours, public location and contact details.
- [ ] On a 375-pixel-wide phone screen, the page and the booking steps work without sideways scrolling.

### R2. Only times that are really free are offered
- [ ] A time is offered only if the whole appointment fits inside working hours and overlaps no other appointment or blocked time. One may start the moment another ends (A8).
- [ ] Times start every 30 minutes, from 24 hours to 8 weeks ahead (A3).

### R3. A customer can book without an account
- [ ] Required: customer name, phone, email, dog's name, breed, size. Optional: notes on health, behaviour or coat.
- [ ] When a required detail is missing or the email is malformed, the form names the problem and keeps everything already typed.
- [ ] When the customer confirms, the appointment is in the diary at once, without approval by the groomer (Q1).
- [ ] When two customers confirm overlapping times at the same moment, exactly one succeeds. The other is told and offered the remaining times, with their details kept.

### R4. Both sides are told about a booking
- [ ] After an online booking, the customer gets an email with service, date, time, price, exact address and a cancellation link; the groomer gets one with the customer's and dog's details.
- [ ] When the groomer moves or cancels an appointment that has an email address, the customer is emailed.

### R5. A customer can cancel online
- [ ] Up to 24 hours before the start, the link cancels the appointment after one confirmation, frees the time and emails the groomer (Q4).
- [ ] Later than that, the link shows the groomer's phone number instead.

### R6. The groomer manages all appointments in one diary
- [ ] The diary shows a day and a week, and is usable on a phone.
- [ ] The groomer can add, move, change the length of, and cancel any appointment. For a phone booking, only a name, service, size and time are required.
- [ ] When an entry by the groomer would overlap another or fall outside working hours, a warning appears, and the groomer can save it anyway.
- [ ] The groomer can block part of a day or a range of days. Appointments already there stay, and are listed in a warning.

### R7. The groomer changes the business details without a developer
- [ ] The groomer can add, edit and hide services, with a price and a duration for each of three sizes: small, medium and large (Q2). The groomer writes what each size means, such as a weight range.
- [ ] The groomer can edit working hours, business name, introduction, contact details, currency, time zone, house rules and privacy notice. The public location and the exact address are separate fields.
- [ ] Changing a service or hours leaves existing appointments, and the prices they were booked at, as they were.
- [ ] Online booking has an on/off switch. When it is off, the page shows the phone number in place of booking.

### R8. Diary, settings and customer details are private
- [ ] Without signing in, no page or web address reveals an appointment or customer. The only exception is a cancellation link, which shows only its own service, date and time.
- [ ] The groomer can reset a forgotten password by email.
- [ ] The groomer can permanently delete a customer's details, starting from one appointment. A warning first lists every appointment with the same email or phone number. Past ones keep only service, price and time; upcoming ones must be cancelled first (A9).

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Appointments | Service, size, price, start, length, status, customer and dog details | The site's database | Until the groomer deletes them (Q5) |
| Business details | Services, hours, blocked time, page details | The site's database | Until changed |

External services: an email-sending service, for all emails above.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| The booking is saved but an email fails | The booking stands, and the diary marks it "email not sent" so the groomer can phone. |
| The customer presses confirm twice | One appointment is made. |
| The connection drops while confirming | The form keeps its details and says it is not known whether the booking was made. Trying again shows the booking if it exists. |
| A customer has two dogs | They book each dog separately (A4). |
| Someone fills the diary with fake bookings | One email address or phone number can hold at most 3 upcoming online bookings (A5). |
| The database is lost | It is restored from a daily backup, kept 30 days (A6). Earlier deletions are then applied again. The deletion warning says how long backups keep the details. |

## Constraints
- The site has its own web address. The groomer owns the accounts for the address, hosting and email service, and approves any cost first (Q8).
- All times use the time zone in the settings, which must be set before booking can be switched on.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a booking page for a dog grooming business | |
| D2 | The page has its own diary, and phone bookings are entered there too | Appointments are in a paper diary today |
| D3 | One groomer at a fixed place, with one list of free times | The owner works alone |
| D4 | The page stands on its own and also shows services, prices, location and contact details | There is no website today |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | The main aim is fewer calls and messages about times | The usual reason for online booking | The page could be a simple request form |
| A2 | Customers have no accounts | Fewer steps for people who book a few times a year | Add sign-in and a list of past bookings |
| A3 | Booking from 24 hours to 8 weeks ahead, every 30 minutes | Time to prepare, without a diary full of distant dates | Change three numbers |
| A4 | One dog per booking | Keeps durations correct | The form takes several dogs and adds up their times |
| A5 | At most 3 upcoming online bookings per customer | Limits abuse without accounts | Change or remove the limit |
| A6 | Daily backups, kept 30 days | There is no longer a paper copy | Change the schedule |
| A7 | The site is in English only | The request was in English | Add translations |
| A8 | Durations include cleaning up and handing over the dog | No separate gap to manage | Add a gap between appointments |
| A9 | Deleting a customer keeps past appointments without personal details | Past work and prices stay on record | Delete the appointments too |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | Are bookings confirmed at once, or do you approve each one, or only new customers? | You | Nothing, but costly to change after step 3 | Confirmed at once |
| Q2 | Do price and time depend on size only, or also on breed or coat? | You | Nothing, but costly to change after step 1 | Three sizes |
| Q3 | Do you want a deposit or payment online, for example against no-shows? | You; refund terms need a legal adviser | Nothing in this version | Payment in person |
| Q4 | May customers cancel online, and how late? | You | Nothing | Until 24 hours before |
| Q5 | What privacy notice is needed, and how long may customer details be kept? | A privacy adviser or your data protection authority | Going live; automatic deletion may have to be built | Not decided; use test data only |
| Q6 | Which vaccination, health or behaviour rules and liability terms must customers accept? | Your insurer, a vet and a legal adviser | Going live; a step to accept them, with a stored record, may have to be built | Not decided; the page states no rules |
| Q7 | What are your business name, services, prices, durations, size limits, hours, contact details, currency and time zone? Should your exact address be public, or only the area? | You | Going live | Clearly marked sample content; only the area is public |
| Q8 | Which hosting, email service and web address, at what monthly cost? | You, from a proposal with prices by the builder | Going live | It runs on the builder's computer with test emails |

## Build order
1. Sign-in and settings (R7, R8; password reset comes in step 4). Check: sign in, add a service with three prices, and find that signed-out visitors cannot open settings.
2. Diary (R6, R8). Check: add a phone booking, block an afternoon, get a warning on an overlap, and delete a customer's details.
3. Public page and booking (R1, R2, R3). Check: book on a phone; the time disappears for others, and two simultaneous attempts give one booking.
4. Emails and cancellation (R4, R5, R8). Check: receive both emails, cancel by link, see the time free again, and reset the password. With email switched off, a booking still succeeds and is marked.
5. Backup and going live (F4). Once Q5 to Q8 are answered, build what Q5 and Q6 require. Check: restore a backup on the real hosting; then enter real details, copy the paper diary, switch booking on and make one booking.
