# Dog Grooming Booking Page

Status: Draft
Date: 2026-12-22

## Summary
A web page where dog owners ask for a grooming appointment at the salon by describing their dog and picking a free time. The groomer ("the owner" below) looks at each request and accepts or declines it. A private appointment book behind the page replaces the paper diary, so the page knows which times are free.

## Success
- A customer can send a complete request from a phone without calling or messaging.
- The owner can judge from the request alone what kind of dog is coming.
- Two accepted appointments never overlap.
- The paper diary is no longer needed.

## Scope
**First version**
- Public booking page: services, dog details, free times, contact details
- Private appointment book: accept or decline requests, add phone bookings, block time off
- Emails to the customer and the owner
- Settings for services, working hours, and salon name and contact details

**Out of scope**
- Instant booking without approval
- Grooming at the customer's home
- Online payment or deposits (see Q2)
- Customer accounts, repeat bookings, text messages, day-before reminders (ideas)

## Main flows
### F1. A customer requests an appointment
1. The customer opens the page and picks a service.
2. They describe the dog and can add a photo.
3. They pick a day and one of the free start times.
4. They enter their name, phone number and email, then send the request.
5. They see a confirmation and receive it by email.

### F2. The owner answers a request
1. The owner gets an email about the new request and opens it in the appointment book.
2. They accept, changing the length or time if needed, or decline with an optional message.
3. The customer gets the answer by email.

### F3. The owner keeps the appointment book
1. The owner signs in and sees appointments and waiting requests by day and by week.
2. They add a phone booking, change or cancel an appointment, or block hours or days.

## Requirements
### R1. The page collects what the owner needs to judge the dog
- [ ] Given a customer is filling in a request, when they leave out the dog's name, breed or mix, size, coat condition, or the behaviour answer (nervous, may bite, both or neither), then the request is not sent and the missing item is pointed out.
- [ ] Given a customer adds a photo, when the owner opens the request, then the photo is shown. A request without a photo can also be sent (A1).
- [ ] Given a customer has two dogs, when they want both groomed, then they send one request per dog (A2).

### R2. Only free times are offered
- [ ] Given a service with a usual length, when the customer picks a day, then they see only start times where that length fits inside working hours without overlapping an appointment, a waiting request or blocked time. One appointment can start when the previous one ends.
- [ ] Given today's date, when the customer looks for times, then they can choose from 24 hours to 8 weeks ahead (A3).
- [ ] Given two customers choose the same time, when the second one sends, then they are told it has just been taken, and can pick another without retyping anything.

### R3. A request is not a booking until the owner accepts it
- [ ] Given a request is sent, when the customer sees the confirmation screen and email, then both say it is waiting for approval.
- [ ] Given a request is waiting, when other customers look at that time, then it is not offered (A4).
- [ ] Given a request is unanswered, when 24 hours have passed, or half the time left before its start if that is sooner, then the owner gets one reminder email (A4).
- [ ] Given a request is still unanswered at its start time, when that time arrives, then it is closed and the customer is told by email that it was not confirmed (A4).

### R4. The owner accepts or declines
- [ ] Given a waiting request, when the owner accepts it, then it becomes an appointment and the customer receives the date, time, service and salon address.
- [ ] Given a dog needs more or less time than usual, when the owner accepts, then they can change the length, day or start time first. If the day or start time changed, the email says so clearly and shows the old and new times.
- [ ] Given the time would overlap another appointment, when the owner accepts, then it is refused and the clash is shown. The same applies to phone bookings and moved appointments.
- [ ] Given the time would overlap a waiting request or blocked time, or fall outside working hours, when the owner accepts, adds or moves an appointment, then they see a warning and can continue (A8).
- [ ] Given a waiting request, when the owner declines it, then the time becomes free and the customer receives the decline with any message the owner wrote.

### R5. The appointment book replaces the diary
- [ ] Given a phone booking, when the owner adds it with a name, phone number, service and time, then that time is no longer offered. The owner can change the length. Email and dog details are optional here.
- [ ] Given a blocked hour or day, when a customer looks at it, then no times are offered in it. Appointments and waiting requests already inside it stay, and the owner is shown them.
- [ ] Given an appointment with an email address, when the owner moves or cancels it, then the customer is told by email.
- [ ] Given someone who is not signed in, when they open the appointment book, then they see only the sign-in page.

### R6. The owner can change the page's content
- [ ] Given the owner is signed in, when they add, change or remove a service (name, description, price, usual length), or change the working hours or the salon's name, address and phone number, then the public page shows the change without help from a developer.
- [ ] Given existing appointments, when a length or working hours change, then those appointments stay as they are.

### R7. The page works on a phone
- [ ] Given a screen 375 pixels wide, when using the public page or the appointment book, then every action works without sideways scrolling.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Requests and appointments | Customer name, phone, email; dog details, photo; time, service, status | The site's private database and file storage | See Q4 |
| Settings | Services, prices, hours, salon details | The site's database | Until changed |
| Owner sign-in | Email and protected password | The site's database | While in use |

The owner can delete the customer details, dog details and photo from any one past, declined or cancelled entry; its date, time and service stay (A9). Data and photos are copied daily to a place separate from the main host and kept for 30 days (A5), so deleted details leave the copies within 30 days. The owner is told this when deleting.

External services: an email-sending service. If it is unavailable, requests and answers are still saved, sending is tried again, and the appointment book marks any email that could not be sent so the owner can phone.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| Connection drops while sending | The customer sees that the request was not confirmed as sent; what they typed stays, and trying again does not create a second request |
| Customer wants to change or cancel | The page and emails tell them to phone the salon; the owner makes the change (A6) |
| Owner forgets the password | They can reset it by email |

## Constraints
- Personal details and photos are visible only to the signed-in owner.
- Technology is the builder's choice (A7).

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a booking page for a dog grooming business | |
| D2 | Customers send a request; the owner accepts or declines each one | The owner needs to see what kind of dog it is first |
| D3 | Customers bring the dog to the salon | |
| D4 | The system becomes the one appointment book, with a screen for phone bookings and days off | Appointments are in a paper diary today |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | The photo is optional; breed, size, coat condition and behaviour are required | A required photo may stop some customers from finishing | The photo becomes required |
| A2 | One dog per request | Each dog needs its own time and decision | Requests hold several dogs and add up their times |
| A3 | Requests are possible from 24 hours to 8 weeks ahead | Leaves time to answer; keeps the calendar manageable | Two settings change |
| A4 | A waiting request holds its time, with one reminder after at most 24 hours, and closes at its start time | Prevents two people waiting for the same time | Several requests could compete for one time, and the owner picks |
| A5 | Daily copy, kept 30 days | The paper diary will no longer be a backup | The backup schedule changes |
| A6 | Messages go by email; customers change or cancel by phone | Email costs little; phoning keeps the owner in control | Text messages add a paid service; online cancelling adds a customer screen |
| A7 | English only, one owner sign-in, and free or lowest-cost hosting; any paid plan needs the owner's approval first | Suits a small single business | Extra languages or staff sign-ins must be built |
| A8 | Only a clash with an appointment is refused; other clashes give a warning | The owner may choose to stay late or put a caller first | Those clashes are refused too |
| A9 | Deleting clears one entry at a time | There are no customer accounts to group entries by | A screen to find and clear everything about one person |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | How many dogs can be groomed at the same time, and by how many people? | The owner | Going live; best answered before step 2, because it is costly to change later | One dog at a time |
| Q2 | Should customers pay a deposit to discourage no-shows? | The owner; an accountant for tax and refund rules | Nothing in this version | No online payment; prices are shown and paid at the salon |
| Q3 | Is there an existing website, name, logo or colours the page should match? | The owner | Step 7 | A separate page with its own link and a plain design |
| Q4 | Which privacy rules apply, what notice must customers see, and how long may details and photos be kept? | A privacy adviser in the owner's country | Going live with real customers | Test data only; nothing is deleted automatically |
| Q5 | Must customers show proof of vaccination or sign anything about bites, injury or health conditions? | The owner with their insurer or a vet | Going live with real customers | The form asks about behaviour only |
| Q6 | What are the real services, prices, usual lengths, working hours, salon details, country, time zone and currency? | The owner | Going live with real customers | Clearly marked sample content; time zone and currency are settings |
| Q7 | Do price and length depend on the dog's size or coat? | The owner | Going live; best answered before step 1, because it changes services and free times | Each service has one usual length and a "from" price; the owner adjusts the length when accepting |
| Q8 | In whose name are the hosting, email and web address accounts, and which address do emails come from? | The owner; Q4's adviser on where data may be stored | Going live with real customers | A test setup with no real customer data |

## Build order
1. Owner sign-in and settings (R6). Check: change a price and see it on a bare public page; signed out, the settings are not reachable.
2. Appointment book with phone bookings and blocked time (R5, except emails). Check: add, move and cancel a booking, and block a day.
3. Free times on the public page (R2). Check: a booking and a blocked day make the right times disappear.
4. Request form with dog details and photo (R1, R3 waiting state). Check: send a request; it appears in the book and its time is no longer offered.
5. Accept and decline (R4). Check: accept one with a longer time, decline another, and try one that clashes.
6. Emails, reminder, closing of unanswered requests, and daily copy (R3, R4, R5). Check: each email arrives at a test address; with email switched off, requests are still saved and marked; restore one daily copy, including a photo.
7. Phone layout and look (R7). Check: complete F1, F2 and F3 on a phone.
8. Going live, after Q1 and Q4 to Q8 are answered. Check: every future appointment in the paper diary is in the book before the link is shared.
