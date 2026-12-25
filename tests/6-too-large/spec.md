# Dog-friendly stays in France (working name)

Status: Draft
Date: 2026-12-25

## Summary
A booking website for places to stay in France, for people who travel with dogs, especially large dogs or more than one. Hosts say exactly which dogs they accept, guests describe their dogs when they ask to book, and the host decides. Guests pay on the site and the business keeps 8%, taken from the host's side. One person, the owner, runs it.

## Success
- A guest with two large dogs can find a place, book it, pay and stay without any action by the owner.
- For every booking, what the guest paid equals refunds + the host's payout + the site's 8%.
- No place is ever booked twice on the site for the same night.

## Scope
**First version**
- Website for phones and computers, in French and English
- Host listings with dog rules and a calendar kept by hand
- Search, booking requests, card payment, refunds and host payouts
- Damage claims that the guest agrees to or refuses
- Admin area for the owner

**Out of scope**
- Calendar exchange with Airbnb, Booking.com and similar: the first thing to add later
- Listings with several identical units, such as campsites and hotels
- Deposits, and charging a guest for damage without their agreement
- Ideas: reviews, chat on the site, seasonal prices, cleaning or dog fees, automatic translation of listings, phone apps

## Main flows
### F1. A host lists a place
1. The host signs up and creates a listing with photos, price and dog rules.
2. The host completes the payment provider's identity and bank account check.
3. The listing goes live, and the host blocks the dates that are not free.

### F2. A guest books
1. The guest searches by place, dates and dogs, and opens a listing.
2. The guest describes their dogs and sends a request; the total is reserved on their card.
3. The host accepts; the guest is charged and the dates are blocked.
4. Both receive each other's contact details and the guest receives the address.
5. After arrival, the host is paid.

### F3. A guest cancels
1. The guest opens the booking and sees the refund they would get.
2. They confirm; the refund is sent and the dates become free.

### F4. A host claims damage
1. After departure, the host sends photos, a description and an amount.
2. The guest agrees and pays, or refuses.
3. The claim closes and both keep the record.

## Requirements
### R1. Everything the site itself says is available in French and English
- [ ] When a visitor switches language, every page, form and error appears in that language.
- [ ] When the site sends an email, it uses the language that person chose.
- [ ] When a host wrote a listing in one language only, it is shown as written, with a note naming that language (A1).

### R2. A host can publish a place with exact dog rules
- [ ] A listing cannot be published without a location in mainland France or Corsica (A2), a photo, a nightly price, a maximum number of people, a maximum number of dogs, and either a maximum weight per dog or "any size".
- [ ] A listing is not visible to guests until the payment provider has approved the host's identity and bank account (A3).
- [ ] When a visitor opens a listing, they see the town but not the exact address.

### R3. A guest can find places that take their dogs
- [ ] When a guest searches with a place, dates, number of people, number of dogs and the weight of the heaviest dog, only listings that are free on every night and accept all of these appear.
- [ ] When a guest searches for a town, places within 30 km (A4) appear, nearest first.

### R4. A night can be booked only once
- [ ] When a host blocks dates, those dates can no longer be requested.
- [ ] When two overlapping requests are accepted at the same moment, only one becomes a booking.
- [ ] When a host accepts a request, other waiting requests for any of the same nights are declined and their guests are told.

### R5. A booking exists only once the host accepts
- [ ] When a guest sends a request, they must give each dog's breed or type and weight, and can add a message; the total is reserved on their card, not charged.
- [ ] When the host accepts within 24 hours, the guest is charged, the dates are blocked, and both receive each other's email and phone number.
- [ ] When the host declines, the guest withdraws, or 24 hours pass or the arrival day begins, the reservation on the card is released and the guest is told.
- [ ] When 12 hours (A5) have passed without an answer, the host gets a reminder.

### R6. The guest sees one price and the host pays the 8%
- [ ] When a guest views dates, they see the full total: nights multiplied by the nightly price (A6), for stays up to 12 months ahead (A16), with nothing added later.
- [ ] When a booking costs 500 euros, the guest pays 500, the host receives 460 and the site keeps 40.
- [ ] Before accepting, the host sees the amount they will receive.
- [ ] When a host changes the price, existing requests and bookings keep the old one.

### R7. One cancellation rule applies to every booking
- [ ] When a guest cancels 14 or more days before the arrival date, they get 100% back.
- [ ] When a guest cancels later than that but before the arrival day, they get 50% back. The host receives the other 50% minus 8% (A7).
- [ ] From the arrival day on, the site gives no automatic refund (A8).
- [ ] When the host cancels before the arrival day, or the owner cancels at any time before the payout, the guest gets 100% back and the site keeps nothing (A9). From the arrival day on, a host cannot cancel and must contact the owner.
- [ ] The rule, with its actual dates, is shown before the guest sends the request.

### R8. The host is paid after the guest arrives
- [ ] At the start of the second day after arrival (A10), the payout is sent if no problem was reported.
- [ ] When the guest reports a problem before then, the payout is paused and the owner is emailed.
- [ ] When a payout fails, the host is asked to correct their bank details and the owner sees it in the admin area.

### R9. A damage claim is paid only if the guest agrees
- [ ] Within 48 hours after the departure day (A11), the host can send one claim per booking with at least one photo and an amount; later than that, they cannot.
- [ ] When the guest agrees, they pay by card on the site and the host receives the full amount.
- [ ] When the guest refuses, or does not answer within 7 days (A11), nothing is charged and the claim closes (A12).
- [ ] Both can still open the closed claim, with its photos and replies.

### R10. The owner can step in alone
- [ ] The owner can see all hosts, listings, bookings, payouts and claims.
- [ ] The owner can hide a listing or block an account; accepted bookings stay valid unless the owner cancels them, but a blocked host's payouts are paused.
- [ ] Until the host has been paid, the owner can refund any part of a booking, and can release a paused payout. After a partial refund, the 8% applies to what remains (A7).
- [ ] No one else can open the admin area.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Accounts | Name, email, phone, language | Site database | Q3 |
| Listings | Address, photos, text, price, dog rules, calendar | Site database | Q3 |
| Bookings | Dates, people, dogs, message, amounts | Site database | Q3 |
| Claims | Photos, amount, replies | Site database | Q3 |
| Cards, identity papers, bank accounts | Never stored by the site | Payment provider | Provider's rules |

External services:
- **Payment provider** for marketplaces (A13): card payments, refunds, host checks and payouts. If it is unavailable, requests and acceptances fail with a clear message and nothing is booked.
- **Email service:** if an email fails, the booking still stands and the information is on the site.
- **Address lookup:** turns a town or address into a map position. If it is unavailable, search says so.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| The card charge fails when the host accepts | No booking; dates stay free; both are told |
| The guest sends the same request twice | One request and one card reservation |
| The host hides a listing with accepted bookings | The bookings stay valid |
| The guest arrives with more or larger dogs than described | The host contacts the owner, who decides |
| A guest disputes a payment with their bank | The owner is emailed and handles it with the payment provider |

## Constraints
- One person runs the site, so hosting, database and backups must be managed services (A14).
- Search results appear within 2 seconds on a 4G phone with 1,000 listings (A15).
- All prices are in euros, and all dates and deadlines use French time.
- Real payments and real users wait until Q1 to Q6 are answered.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a competitor to Airbnb | |
| D2 | A real business with payment on the site, not a demand test or demo | |
| D3 | 8% of every booking, from the first one, out of the host's side | |
| D4 | For people travelling with dogs, especially large dogs or several | |
| D5 | France, in French and English | |
| D6 | The host accepts or declines within 24 hours; the guest is charged only then | |
| D7 | Full refund up to 14 days before arrival, 50% after that, for every booking | |
| D8 | Damage claims go through the site, and the guest must agree to pay | No automatic charges |
| D9 | One bookable place per listing | |
| D10 | Calendars kept by hand; calendar exchange comes first afterwards | No hosts lined up yet |
| D11 | The owner runs the site alone | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Hosts write in French, English or both; nothing is translated for them | Avoids wrong translations of house rules | Add a translation service |
| A2 | "France" means the mainland and Corsica | Overseas areas can have different tax rules | Allow more locations; check taxes |
| A3 | Listings go live after the provider's check, without the owner's approval | You work alone | Add a review queue |
| A4 | A town search covers 30 km | Few listings at the start | Change one number |
| A5 | One reminder after 12 hours | Half of the time allowed | Change one number |
| A6 | One nightly price per listing, with no cleaning, dog or seasonal prices | Simplest full price for guests | Add price rules to listings, search and totals |
| A7 | After any partial refund, the 8% applies only to what the guest still pays | You earn only on what the host earns | Change the split |
| A8 | From the arrival day on, no refund for cancelling, no-shows or leaving early unless the owner grants one | You did not say whether the 50% continues after arrival | Extend the 50% rule |
| A9 | If the host or owner cancels, the guest gets everything back | The guest did nothing wrong | Add another rule |
| A10 | Payout at the start of the second day after arrival | Leaves time to report a false or unsuitable listing | Change the timing |
| A11 | 48 hours to claim, 7 days to answer | Damage is still easy to trace | Change two numbers |
| A12 | A refused claim ends on the site; the owner does not rule on it | The guest must agree to pay | Add a decision step for the owner |
| A13 | Stripe Connect or a similar service; its costs come out of your 8%, including on refunds and claims | Guest and host see simple amounts | Raise the fee or pass the costs on |
| A14 | The builder picks common web technology with data stored in the EU | You named none | Rebuild on your choice |
| A15 | Up to 1,000 listings | Enough for a start | Plan for more capacity |
| A16 | Guests can book up to 12 months ahead | Covers next summer's holidays | Change one number, within the limit found in Q1 |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | May the site hold guests' money until after arrival, and for how long before the stay? What licence or contract is needed? | Payment provider and lawyer | The payment design in build step 4, and real payments (R5 to R9) | Steps 1 to 3 only |
| Q2 | Which taxes and reports apply: tourist tax, VAT on the 8%, reporting hosts' income? | Accountant | Real payments (R6) | Test payments only; no tax lines shown. Taxes may change the totals in R6 |
| Q3 | How long is each kind of data kept, and how are deletion requests handled? | Privacy adviser | Launch | Test data only |
| Q4 | What must a listing prove or show, such as a registration number, and may hosts refuse assistance dogs or certain breeds? | Lawyer | Launch (R2, R5) | Test listings only |
| Q5 | Are the terms, the cancellation rule and the claims process valid for French consumers? | Lawyer | Launch (R7, R9) | Placeholder terms, marked as such |
| Q6 | What are the name, web address and brand? | You | Launch | Working name, plain design |

## Build order
1. Accounts, both languages and the page frame (R1). Check: sign up in each language and receive an email in it.
2. Listings and the calendar, with the provider's host check in test mode (R2, R4). Check: a listing appears only after the test check passes.
3. Search (R3). Check: a search with two 40 kg dogs shows only places that accept them.
4. Requests, acceptance and test payments (R4, R5, R6), once the provider has answered Q1 on how long money can be held. Check: a 500 euro booking splits into 460 and 40; accepting two overlapping requests gives one booking.
5. Cancellations and refunds (R7). Check: cancel at 14 days, at 13 days and as the host.
6. Payouts and problem reports (R8). Check: a reported problem stops the test payout.
7. Admin area (R10). Check: the owner refunds a paused booking; another account cannot open the area.
8. Damage claims (R9). Check: agree to one, refuse one and leave one unanswered.
9. Launch, once Q1 to Q6 are answered. Check: two small real bookings, one paid out and one refunded.
