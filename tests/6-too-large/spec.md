# Dog stays (working title)

Status: Draft
Date: 2026-12-22

## Summary
A booking website for places to stay in France that suit people travelling with dogs, especially large dogs or more than one. Hosts list places with exact dog rules, and guests see only places that accept their dogs. Guests pay on the site and the business keeps 8% of each booking. One person, the owner, runs it.

## Success
- A guest with two giant dogs can book and pay without asking a host whether the dogs are allowed.
- From the first real booking, the host receives 92% and the site keeps 8%, with no manual calculation.
- The owner can run the site alone from its admin pages.

## Scope
**First version**
- A website for phones and computers covering F1 and F2 below, with owner admin pages

**Out of scope**
- Damage deposits, and forcing a guest to pay a claim
- Split payments, changing a paid booking, discounts, automatic pricing
- Countries other than France, currencies other than the euro
- Reviews, mobile apps
- Calendar sync with Airbnb and other sites (idea)
- Automatic translation of listings and messages (idea)

## Main flows
### F1. A host lists a place
1. The host signs up, describes the place, and sets dog rules, prices and dates.
2. They complete the payment provider's identity and bank steps, and submit the listing.
3. The owner approves it, or rejects it with a reason.

### F2. A guest books
1. The guest enters a place, dates, number of people, and each dog's size.
2. They see matching listings with the total price, open one and send a request.
3. The host accepts. The guest pays, and the booking is confirmed.
4. Either side can cancel before check-in, and sees the exact refund first.
5. The host is paid after checkout, and can claim for damage. The owner helps if they disagree.

## Requirements
### R1. Hosts describe a place and its dog rules
- [ ] Given a new listing, when the host submits it, then it must have a title, description, photos, address, whole place or private room, maximum people, check-in and checkout times, nightly price, maximum number of dogs and largest dog size accepted.
- [ ] Given the price section, when the host fills it in, then they can add an optional cleaning fee per stay and an optional fee per dog per stay (A1).
- [ ] Given the calendar, when the host blocks dates, then those dates cannot be requested.

### R2. Only approved listings are public
- [ ] Given a submitted listing, when the owner has not approved it, then guests cannot find or open it.
- [ ] Given a host who has not finished the payment provider's checks, when the owner tries to approve the listing, then the site refuses and says why.
- [ ] Given an approved listing, when the host changes anything except prices, dates or descriptive text, then the change waits for approval and the approved version stays public (A2).
- [ ] Given an approved listing, when the owner suspends it, then it leaves search and takes no new requests; paid bookings stay.

### R3. Search shows only places that accept the guest's dogs
Sizes: small up to 10 kg, medium up to 25 kg, large up to 45 kg, giant over 45 kg (A3).
- [ ] Given two giant dogs, when the guest searches, then every result accepts at least two dogs and giant dogs.
- [ ] Given chosen dates, when results appear, then each is free on every night, has room for the number of people, and shows the total including cleaning and dog fees.
- [ ] Given a listing opened by direct link, when the guest's dogs do not fit its rules, then they cannot send a request.

### R4. The host accepts, then the guest pays
- [ ] Given a request, when the host does not answer within 48 hours, or before the arrival day begins, then it expires and the guest is told (A4).
- [ ] Given an accepted request, when 24 hours pass without payment, or the arrival day begins, then it expires and the dates reopen (A4).
- [ ] Given two requests for overlapping dates, when the host accepts one, then those dates are held and the other is declined.
- [ ] Given a successful payment, when the booking is confirmed, then the guest sees the exact address, which was hidden until then.

### R5. The site keeps 8% from the host's side
- [ ] Given 5 nights at €100, a €40 cleaning fee and two dogs at €10 each, when the guest books, then they pay €560, the site keeps €44.80 and the host receives €515.20 (A1). No site fee is added for the guest, and the host sees their share before accepting.

### R6. Hosts are paid after checkout
- [ ] Given a paid booking, when 24 hours have passed since checkout time, then the host's share is sent.
- [ ] Given a problem the guest reports between check-in and that moment, when it is open, then the payout waits until the owner releases it or refunds part or all of the booking (A5).
- [ ] Given a host who has been paid, when the owner opens the booking, then the site offers no refund (A5).

### R7. Cancellations follow one rule
Days are calendar days in French time. A booking keeps the prices and check-in and checkout times it was paid with, even if the listing changes.
- [ ] Given a guest who cancels 14 or more days before the arrival date, when they confirm, then they get 100% back.
- [ ] Given a guest who cancels later but before check-in time, when they confirm, then they get 50% back; the other 50% is split 92% to the host and 8% to the site (A6).
- [ ] Given check-in time has passed, when the guest leaves early or never arrives, then there is no automatic refund (A6).
- [ ] Given a host who cancels before check-in time, when they confirm, then the guest gets 100% back. After that, only the owner can cancel.
- [ ] Given a late guest cancellation, when the host is owed their share, then it is sent on the original payout date.

### R8. Hosts can claim for damage
- [ ] Given a finished stay, when the host claims within 72 hours of checkout, then the guest is asked to agree or disagree within 7 days (A7).
- [ ] Given a guest who agrees, when they pay, then the full amount goes to the host, with no 8% (A7). If they have not paid within 7 days of agreeing, the owner is alerted.
- [ ] Given a guest who disagrees or does not answer, when that happens, then the owner sees the photos, messages and both accounts, and can write to both and close the claim. Nothing is charged unless the host lowers the amount and the guest agrees to it.

### R9. Guests and hosts can message each other
- [ ] Given a request or booking, when either side writes, then the other sees it on the site and gets an email.

### R10. The owner runs the site alone
- [ ] Given the admin pages, when the owner signs in, then one list shows listings to approve, reported problems, disputed or unpaid claims, and failed payments or payouts.
- [ ] Given a booking whose host has not been paid, when the owner cancels or refunds it, then they choose the amount, and the rest is split 92% to the host and 8% to the site.

### R11. The site works in French and English
- [ ] Given either language, when a visitor uses any page or receives any email, then all of the site's own text is in that language.
- [ ] Given text written by a host or guest, when it is shown, then it appears as written (A8).

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Accounts | Name, email, phone, language | Site database | Q3 |
| Listings | Details, photos, address, dog rules, calendar | Site database and file storage | Q3 |
| Bookings and claims | Dates, dogs, amounts, messages, evidence | Site database and file storage | Q3 |
| Cards, bank and identity details | Never stored by the site | Payment provider | Provider's rules |

External services:
- **Payment provider** with marketplace payouts, Stripe Connect (A9). If unavailable, nothing is confirmed and the guest is asked to try again.
- **Email.** If sending fails, the booking still stands and the email is retried.
- **Maps and address search.** If unavailable, search by town name still works.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| Payment arrives after the hold expired | Confirm if the dates are still free and the arrival day has not begun; otherwise refund in full |
| A refund or payout fails | It appears in the owner's list and is not marked as done |
| Someone closes an account, or a host deletes a listing, with a paid booking ahead | Refused until the booking is finished or cancelled |

## Constraints
- No public launch and no real payments until Q1 to Q5 are answered. Until then the site is private and uses the provider's test mode.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a competitor to Airbnb | |
| D2 | A real business | |
| D3 | For people travelling with dogs, especially big ones or more than one | |
| D4 | Guests pay on the site once the host accepts; the site keeps 8% from the first booking | "Otherwise it isn't a business" |
| D5 | The 8% comes from the host's side | |
| D6 | France only, in French and English | |
| D7 | Search hides places that do not accept the guest's dogs | |
| D8 | Damage claims go through the site, with no deposit and no forced payment | |
| D9 | One cancellation rule: full refund up to 14 days before arrival, 50% after that; full refund if the host cancels | |
| D10 | Every new listing is approved before it is public | |
| D11 | The team is one person for now | |
| D12 | Hosts are paid 24 hours after checkout, so refunds during a stay come from money not yet sent | Safer for the owner, who will explain it to hosts |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Hosts may charge cleaning and dog fees; the 8% applies to the whole total | Large dogs mean more cleaning; avoids moving price into fees | Fee fields and the 8% calculation change |
| A2 | Only changes to prices, dates and descriptive text skip approval | Keeps approval meaningful without daily work | The owner reviews more or fewer changes |
| A3 | Four dog sizes, by weight | Guests know their dog's weight | Listing form and search change |
| A4 | 48 hours to answer, 24 hours to pay | Dates are not blocked for long | Two settings change |
| A5 | Guests can report a problem until the host is paid; after that the site gives no refund | The money has left the site | The site recovers money from hosts, or the business pays |
| A6 | The 8% also applies to money kept after a late cancellation; no automatic refund after check-in | Same rule for all money the host earns | Refund calculation changes |
| A7 | 72 hours to claim, 7 days to answer, no 8% on damage; the business covers the payment provider's charge on it | Evidence is fresh; damage is not income | Two settings and the claim payment change |
| A8 | Hosts' and guests' text is not translated | Smaller first version | A translation service is added |
| A9 | Stripe Connect; its charges come out of the 8%, so the business keeps less than 8% | It handles host identity checks and payouts | Different payment build, or a different fee |
| A10 | Hosts who also list elsewhere block those dates by hand | They still accept each request, so can check first | Calendar sync joins the first version |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | May the business take guests' money and hold it until after checkout, for how long (bookings may be paid months ahead), and what must the terms say about its role, cancellations and damage claims? | Lawyer, with the payment provider | Launch and real payments | Test mode |
| Q2 | What tourist tax, VAT and income reporting apply to the site and hosts, and who collects them? | Accountant or tax adviser | Launch and real payments | The price breakdown has a separate tourist tax line, set to zero |
| Q3 | What privacy notices are needed, and how long must bookings, messages and evidence be kept? | Privacy lawyer | Launch and real payments | Closing an account disables it and hides its listings; records are kept |
| Q4 | What must hosts prove or display to let a place, such as a registration number? | Lawyer | Launch and real payments | An optional registration number field |
| Q5 | Do French rules on certain dog breeds, or insurance for dog damage, require anything of the site? | Lawyer and insurer | Launch and real payments | Ask only number and size of dogs |

## Build order
1. Accounts, both languages and owner access (R11, R10). Check: sign up in each language, and confirm a normal account cannot open admin pages.
2. Listings, dog rules, calendar and approval, with payment checks simulated (R1, R2). Check: a listing is public only after approval.
3. Search (R3). Check: two giant dogs return only listings that accept them, with correct totals.
4. Requests, holds and messages (R4, R9). Check: accepting one of two overlapping requests declines the other.
5. Host payment setup, payment and the 8% in test mode (R2, R4, R5). Check: the €560 example gives the stated amounts.
6. Payouts, problem reports, cancellations and refunds (R6, R7, R10). Check: cancel 14 and 13 days before arrival and compare refunds; report a problem mid-stay and confirm the payout waits.
7. Damage claims (R8). Check: one agreed and one disputed claim.
8. Failures in the table above (R10). Check: trigger each in test mode.
9. After Q1 to Q5 are answered: apply the answers and turn on real payments. Check: one small real booking, paid out and matched to the 8%.
