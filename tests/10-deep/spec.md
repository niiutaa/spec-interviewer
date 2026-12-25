# School trip consent and payments

Status: Draft
Date: 2026-12-25

## Summary
A website for one primary school in Ireland with about 200 children. The office sets up a trip, and parents get a personal link by email to give consent and pay by card. It replaces paper slips and cash in envelopes, so the three office staff always know who is going, who has not answered and who still owes money.

## Success
- For any trip, the office sees each child's consent and balance on one screen.
- For any trip, the card payments and refunds shown match the payment company's records to the cent.
- A parent can consent and pay on a phone without creating an account or calling the office.

## Scope
**First version**
- Everything under Requirements

**Out of scope**
- Medical, dietary and emergency contact details: they stay in the school's existing records
- Teacher sign-ins, parent accounts and text messages
- Automatic discounts for brothers and sisters
- Ideas: limited places, automatic reminders, cancellation emails, export for the school's accounts, payments for other things

## Main flows
### F1. Set up a trip
1. Staff upload the spreadsheet if it has changed.
2. They create the trip, choose the children and adjust any child's price.
3. They check the recipients and send the request.

### F2. Parent answers and pays
1. The parent opens the link in the email.
2. They answer yes or no for each of their children on the trip.
3. After a yes, they pay all or part of the price.

### F3. Follow up
1. Staff see who has not answered, who disagrees and who owes money.
2. They send reminders, record slips and cash, and resolve disagreements.
3. They print the list for the teacher.

### F4. Give money back
1. Staff choose one child, or cancel the trip and choose everyone.
2. They confirm the amounts. Card money goes back to the card, and cash is ticked off when handed over.

## Requirements
### R1. The spreadsheet is the only source of children and parents
- [ ] When staff upload it, they see which children are new, changed or missing, and nothing changes until they confirm.
- [ ] Rows that cannot be read are listed with the reason, and the other rows can still be loaded.
- [ ] A child missing from a new upload cannot be added to new trips. Their existing trips, links and payments stay until staff take them off the trip.
- [ ] When a parent is removed or their email address changes, their old links stop working. Staff can send a link to the new address. For a removed parent, staff choose whether answers on current trips still count.

### R2. Staff create trips and send requests
- [ ] A trip has a name, destination, start and end date and time, description, price (which may be zero), reply deadline, and children chosen by class or one by one.
- [ ] Before sending, staff see how many parents will be emailed and which children have no parent with an email address.
- [ ] Every parent listed for a child gets their own email. A parent with several children on the trip gets one email covering them all.
- [ ] A child added later gets the request. A child cannot be removed while the school holds money for them.

### R3. A personal link opens one parent's page for one trip
- [ ] The page shows only the trip, the first names of that parent's children on it, that parent's own answers, and each child's price and amount still owed. It never names the other parent or states their answer or payments (A10).
- [ ] Opening the link changes nothing: an answer counts only when the parent presses a button.
- [ ] The link cannot be guessed, and stops working at the end of the trip's last day.

### R4. Each parent's answer is kept, and together they decide the child's status
- [ ] The status follows this table:

| Answers | Status |
|---|---|
| None | No answer |
| At least one yes, no "no" | Going |
| At least one "no", no yes | Not going |
| A yes and a "no" | Office to resolve |

- [ ] When staff resolve a disagreement, their decision, name and the time are recorded. It stands until a parent changes their answer; then the table applies again.
- [ ] Parents can give or change an answer online until the reply deadline. After that only staff can, on a parent's behalf (A1). To send a request or a no-answer reminder after the deadline, staff must first set a new one.
- [ ] Each answer is stored with the parent, the time and the trip details shown to them.
- [ ] If a date or the destination changes after sending, staff are warned, all answers are cleared, and the request is sent again. For any other change, staff choose whether to do this. Payments are always kept (A2).

### R5. Payment never affects a child's place
- [ ] A child with status Going stays Going whatever is owed.
- [ ] Parents cannot pay for a child who is not Going. If the school already holds money for that child, staff see this marked. If the status is Office to resolve, the page says the office will be in touch.

### R6. Parents pay by card, in parts if they want
- [ ] While a child is Going, either parent can pay any amount up to what is owed, subject only to the payment company's minimum, until the link stops working.
- [ ] A parent with several children Going on the trip can pay for them in one card payment. If they pay less than the total, they choose how much goes to each child, and each child's share is recorded separately.
- [ ] A payment counts only when the payment company confirms it, even if the parent closes the page. The same confirmation received twice counts once.
- [ ] Card details are entered only on the payment company's page and never reach this system.
- [ ] If more is paid than is owed, all of it is recorded and the child is marked "Overpaid" for staff. Nothing is refunded automatically.

### R7. Staff can change the price for one child, down to zero
- [ ] Parents of that child see only the child's own price. No reason is asked for or stored.
- [ ] A change to the trip price applies to every child on the trip except those with their own price, and what they owe is recalculated.

### R8. Staff record paper slips and cash
- [ ] Staff can enter a named parent's answer, or a cash amount for a child, including after the trip. The record shows who entered it and when.
- [ ] A mistaken entry can be cancelled but stays visible in the child's history.

### R9. Staff send reminders
- [ ] Staff can remind the parents of children with no answer, or of children who are Going with money owed. They see the recipients, and can leave families out, before sending (A3). Reminders stop when the links do; money owed after that is settled with the office.

### R10. Staff refund one child or a whole trip
- [ ] For one child, staff see that child's share of each payment and choose how much of it to refund. Shares of brothers and sisters are untouched.
- [ ] Cancelling a trip stops answers, payments and reminders, and the parents' page says the trip is cancelled. Staff can then refund everyone after confirming the number of children and the total.
- [ ] Card refunds go to the card that paid. Cash is shown as "to hand back" until staff tick it off.
- [ ] A refund returns any overpayment first. Beyond that, if the child is Going, their price drops by the amount refunded, so it is not owed again. If the child is not Going, the price stays, in case the answer changes.
- [ ] If some refunds fail, those are listed and can be retried, and no payment is refunded twice.

### R11. Staff print a list for the teacher
- [ ] It shows the children who are Going, by class, with a total, and separately those not confirmed, without a reason. It contains nothing about prices or payments.

### R12. Only the office staff can sign in
- [ ] Each of the three has their own sign-in with a second step, such as a code from their phone (A4). All three can do everything, including adding or removing a staff sign-in. The last one cannot be removed.

### R13. Data is deleted when its period ends
- [ ] Each period in the table below is a setting, counted from the trip's last day or, for children and parents, from when they leave the spreadsheet. When it ends, staff see what is due and confirm the deletion.
- [ ] While any period is empty, the system emails only a list of test addresses and takes only test payments.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Children and parents | Child's name and class; parents' names and emails | The system's database | See Q3 |
| Trips and answers | Trip details, answers, who entered them | The system's database | See Q3 |
| Payments | Amounts, dates, refunds, payment company reference | The system's database and the payment company | See Q3 |

- **Payment company**: takes cards and makes refunds (A5). If it is unavailable, parents can still consent and are asked to pay later.
- **Email service**: sends requests and reminders. If it is unavailable, unsent emails are retried.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| An email cannot be delivered | Staff see it next to the child |
| Both parents share one email address | They get one email. If staff record an answer from the second parent, it counts separately |
| A bank reverses a card payment | The amount is owed again, and staff see why |
| The system is down before a trip | Staff use the last printed list; the instructions tell them to print one the day before |

## Constraints
- Nobody technical looks after it. It uses hosted services that handle their own updates, with daily backups kept for 30 days (A6).
- Before step 1, the builder lists the services needed with their expected monthly cost and gets the school's agreement.
- The site and its emails use the school's own web address, and replies go to the office. The parent who manages the school's website changes the settings once.
- Plain written instructions cover every flow above, restoring a backup, and those web address settings.
- Only made-up children and test payments are used until Q1 to Q4 are answered.
- Parent pages work on a phone screen without sideways scrolling.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a system for the primary school to collect consent and payments from parents for school trips | |
| D2 | Online card payment is added; today it is cash in envelopes | |
| D3 | Consent alone confirms a place, and payment is tracked separately | |
| D4 | No medical details | The office already has them |
| D5 | Build their own system | They do not have Aladdin |
| D6 | Children and parents' emails come from the secretary's spreadsheet | |
| D7 | Staff can record slips and cash for a parent | |
| D8 | Both parents are asked; one yes is enough unless the other says no, then the office resolves it | |
| D9 | Personal links without passwords, which stop working after the trip | |
| D10 | Refunds are made from this system, and only when staff say so | |
| D11 | Only the three office staff, including the principal, sign in; teachers get a printed list | There are only three of them |
| D12 | Parents can pay in parts, any amount at a time | |
| D13 | The office can lower one child's price, down to zero, without storing a reason | |
| D14 | Nobody technical will maintain it | |
| D15 | A parent can pay for several children in one card payment | |
| D16 | The school's own web address is used; a parent who does the website looks after it | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Parents cannot answer online after the reply deadline | Staff need a stable list for booking | Answers stay open until the trip, and staff need an alert for late changes |
| A2 | A new date or destination needs fresh consent; other changes need it only if staff say so | Parents agreed to something else | Answers are kept and parents are only told |
| A3 | Reminders go out only when staff press a button | The office may not want to chase some families | A schedule has to be built |
| A4 | Staff sign in with a second step | The system holds children's names and can send money out | Password only |
| A5 | The payment company is Stripe or a similar one with Irish accounts, its own payment page and a test mode | No existing account to fit | The payment and refund steps are rebuilt for another company |
| A6 | Daily backups, kept for 30 days | At most one day of entries is lost | Cost and hosting choice change |
| A7 | The spreadsheet has one row per child: name, class, and up to two parents with emails. Children are matched between uploads by name and parent email, and staff decide doubtful matches | The real file has not been seen | The upload is adapted to its columns |
| A8 | The school pays the card fees, and parents pay exactly the trip price | Simplest for parents | Prices have to include the fee |
| A9 | Everything is in English | The conversation was in English | Each page and email needs an Irish version |
| A10 | A parent may work out from the amount owed, or from payment being closed, that the other parent has paid or said no | It follows from sharing one balance and from D8 | Each parent needs their own balance |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | What may the school charge for a trip, and must parents be told that payment is voluntary? | Board of management, with the schools' financial support body (FSSU) | Real use of payments; wording of requests and reminders | Wording is marked as a draft |
| Q2 | Whose consent legally counts, is a button press enough, and must paper slips be kept? | Board of management, with its legal adviser | Real use of consent | Test families only |
| Q3 | How long is each kind of data kept, what must the privacy notice say, and which service providers and locations are acceptable? | Whoever handles data protection for the school | Final choice of services in step 1; loading real children | Services that may have to change; periods stay empty (R13) |
| Q4 | Who opens the payment account in the school's name, and which bank account receives the money? | Board of management or treasurer | Real payments | The payment company's test mode |
| Q5 | Who does the office call if the fault is in the system itself, not in a hosted service? | Principal | Nothing in the build; settle it before real use | Paper slips and cash, as today |

## Build order
1. Staff sign-in (R12). Check: three test staff can sign in, and nobody can without the second step.
2. Spreadsheet upload (R1). Check: a made-up file of 200 children loads, and a changed copy shows the right differences.
3. Trips, emails and links (R2, R3). Check: a test parent with two children gets one email from the school's own address, and the link shows only those two.
4. Answers and status (R4). Check: every row of the status table, a resolved disagreement and a changed date.
5. Slips, cash and prices for one child (R7, R8). Check: balances are right after a part payment in cash, a lower price and a cancelled entry.
6. Card payments (R5, R6). Check: in test mode, pay in two parts, pay for two children at once, close the page before returning, and send one confirmation twice.
7. Refunds and cancelled trips (R10). Check: refund a test trip with card, cash and shared payments and one failed refund, then compare with the payment company's records.
8. Reminders and printed list (R9, R11). Check: only the right parents are reminded, and the list has no payment information.
9. Deletion, backups and instructions (R13). Check: expired test data is offered for deletion, a backup is restored, and with an empty period no real address gets an email. Have one of the office staff run a test trip using only the instructions.
