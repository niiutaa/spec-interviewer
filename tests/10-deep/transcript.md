**User:**

/spec-interviewer a system for our primary school to collect consent and payments from parents for school trips --deep

---

**Skill:**

Here is how I understand the idea. Correct anything that is wrong while you answer.

**Your idea as I read it:** A web page for one primary school where staff set up a trip, and parents give consent and pay for their child from their phone (the phone part is my guess). It replaces chasing paper slips and money, so staff can see at any moment who has agreed, who has paid and who still needs a reminder (my guess). It works if, before each trip, the school has a complete and reliable list without anyone checking slips by hand (my guess).

I'll ask only what changes what gets built: 20 questions at most, probably fewer. You can answer like "1A, 2C, 3B", write your own answer, or say "you decide" for any question. Say "enough" to stop the questions.

**1. How do parents pay the school for trips today?**
- **A. Cash or cheques, nothing online.** The system would need online card payment added, and the school would have to open an account with a payment company.
- **B. An online payment service the school already has** (please tell me which one). The system would send parents there to pay instead of taking money itself, and would need a way to learn who has paid.
- **C. Bank transfer.** The system would give each parent a payment reference, and the office would match incoming transfers to children. There would be no card payment.

**2. A parent has given consent but has not paid by the deadline. What happens to the child's place?**
- **A. The child still goes, and staff see the payment as outstanding (Recommended).** Consent alone confirms the place. Payment is tracked separately, and an unpaid amount never removes a child from the list.
- **B. No payment, no place.** The place is confirmed only when both are done. The system needs a cut-off that releases the place, and a way for staff to make exceptions.
- **C. It differs from trip to trip.** Staff choose rule A or B when they set up each trip, so both have to be built.

I recommend A because leaving a child behind over money is hard to undo. Some places also limit what schools may charge for or require, so someone at the school who knows those rules will need to confirm this, whichever you choose. I'll note that in the spec.

**3. Besides "yes, my child may go", what should parents fill in for a trip?**
- **A. Only the consent (Recommended).** Medical, dietary and emergency contact details stay in the school's existing records, where staff look them up. This system stores no health information.
- **B. Consent plus medical, dietary and emergency contact details, for every trip.** The system needs a longer form, strict limits on which staff can see the answers, a deletion date, and a list for the trip leader to take along.
- **C. Consent, plus checking details given earlier.** Parents enter the details once, then confirm or correct them for each trip. This needs everything in B, plus a lasting record for each child that is kept between trips.

---

**User:**

1A, cash in envelopes. 2A. 3A, the office already has the medical details. We're in Ireland, about 200 children.

---

**Skill:**

Noted: online card payment replaces cash in envelopes, consent alone confirms a child's place, and no medical details are stored in the system. It is for one school in Ireland with about 200 children.

**Check this before you build anything.** Aladdin, an office system for Irish primary schools, has a parent app that already covers [permissions](https://www.corpuschristi.ie/parents/aladdin/) and [card payments for things like trips](https://nenaghcbsp.ie/e-payments/). Some schools have to buy the parent app as an extra. If your office already uses Aladdin, switching that on may be cheaper than building and looking after your own system. If you want to look into that first, tell me and we can pause here. Otherwise, here are the next three questions.

**4. Where does the office keep the list of children and their parents' contact details?**
- **A. In an office system or spreadsheet, with an email address for nearly every parent** (please tell me which system). The office would upload a file from it, and requests and reminders would go out by email.
- **B. The same, but mobile numbers are what's reliable, not emails.** The office would still upload a file, but messages would go by text. That needs a paid texting service, with a small cost for each message.
- **C. On paper, or often out of date.** The system would need an extra first step where parents' details are collected and the office checks them before the first trip.

**5. A parent can't or won't use the website and sends a signed slip and cash. What should the office do?**
- **A. Record it in the system for them (Recommended).** Staff can enter consent and cash on a parent's behalf. The system shows who entered it and when, so the trip list stays complete.
- **B. Accept the slip, but not cash.** Staff can enter consent only, and all money comes in by card. There is no cash to count, but the child shows as unpaid until someone pays online.
- **C. Online only.** Staff can't enter anything for a parent. This is the simplest to build, but those families have to be helped to do it online.

**6. A child's parents live apart. One says yes to the trip and the other says no. What should happen?**
- **A. Ask both parents, and one yes is enough unless the other says no (Recommended).** The system keeps each parent's answer. If they disagree, the child is marked "office to resolve" and is not confirmed until the office decides.
- **B. Ask one main contact per child.** Only that parent gets the request, and their answer counts. The school sorts out any disagreement outside the system.
- **C. Both parents must say yes.** The child is confirmed only when both have answered. The system has to chase each of them, and handle children with only one parent on record.

Whose consent legally counts is for the school to confirm with whoever advises it, so I'll list that as an open question in the spec whichever you choose.

That makes 6 of at most 20 questions.

---

**User:**

We don't have Aladdin and we've decided to have our own, so carry on. 4A, a spreadsheet the secretary keeps. 5A. 6A.

---

**Skill:**

Noted: you're building your own system. The secretary's spreadsheet supplies the children and parents' email addresses, staff can record paper slips and cash, and both parents are asked, with the office resolving any disagreement.

**7. A parent gets the email about a trip. How do they get in to answer and pay?**
- **A. Through a personal link in the email, with no password (Recommended).** The link opens that parent's own page. There is nothing to remember, but anyone the email is forwarded to could answer in their place. The page would therefore show very little about the child, and the link would stop working after the trip.
- **B. By signing in with an email and password.** This is harder for someone else to misuse, and parents can look back at past trips. It needs account set-up, password resets, and someone in the office to help parents who get stuck.

**8. A trip is cancelled, or a child is ill on the day, after the parent has paid. How does the money go back?**
- **A. The office refunds it from this system (Recommended).** Staff choose one child or the whole trip, and card payments go back to the card. Cash is handed back in person and ticked off. Nothing is refunded until staff say so.
- **B. The office refunds it on the payment company's own website.** Staff then mark it as refunded here. There is less to build, but a cancelled trip means doing each child by hand, and the two records can drift apart.
- **C. It becomes credit towards the child's next trip.** The system has to keep a running balance for each child, and you'd need a rule for children who leave the school.

**9. Who on the staff should see what?**
- **A. The office and principal see everything. Teachers see only consent, and only for their own class (Recommended).** Teachers know who is coming but not who hasn't paid. This needs two kinds of staff access, and each class linked to its teacher.
- **B. Only the office and principal use the system.** Teachers get a printed list for the trip. There is one kind of staff access and no teacher sign-ins.
- **C. All staff see everything, including who hasn't paid.** This is also one kind of access, but every teacher needs a sign-in, and families' payment situations are visible to all of them.

That makes 9 of at most 20 questions. I expect one more short round after this, about prices and who will look after the system.

---

**User:**

7A. 8A. 9B, there are only three of us in the office.

---

**Skill:**

Noted: parents get in through personal links, staff make refunds from the system, and only the three of you in the office can sign in. Teachers get a printed list. I'm assuming the principal is one of the three or gets what they need from you, so correct me if not.

This should be the last round, unless your answers raise something new.

**10. The school tour costs €60 and a parent can't pay it all at once. What can they do?**
- **A. Pay in parts, any amount at a time, until it's paid off (Recommended).** The system keeps a balance for each child on each trip, and reminders show what is still owed. This also lets separated parents each pay a share.
- **B. Pay the full amount only.** A child is either paid or unpaid, which is simpler to build and check. Anyone who needs to spread the cost arranges it with you and pays in cash.
- **C. Pay a deposit, then the rest by a second date.** You set two amounts and two dates for each trip, and the system chases each one separately.

**11. A family can't afford the trip, or has three children going. Can the price differ from child to child?**
- **A. Yes, the office can lower the price for one child, down to zero (Recommended).** That family simply sees their own price. The reason isn't stored, and nothing on the printed list shows it.
- **B. No, everyone is charged the same.** There is one price per trip. If the school covers a family's cost, the child keeps showing as unpaid.
- **C. Yes, plus an automatic discount for brothers and sisters.** This needs everything in A, plus the discount rule, and the spreadsheet must show which children are in the same family.

**12. Once it's built, who will keep the system running: updates, backups, and fixing it if it stops the night before a trip?**
- **A. Nobody technical at the school.** It would be built on ready-made hosted services that handle updates and backups themselves. That means a monthly fee and fewer choices, plus plain instructions for the office.
- **B. A person or company you already use for IT** (please tell me what they look after now). It would be built to fit what they already run, with technical notes for them.
- **C. A parent or volunteer with technical skills.** It would be built as in A, with technical notes as well, so that someone else can take over when they leave.

That makes 12 of at most 20 questions. After this I'll write the spec, have it checked, and show it to you for approval.

---

**User:**

10A. 11A. 12A, nobody technical. And yes, the principal is one of the three.

---

**Skill:**

The draft spec is written, in `specs/school-trips.md`. A separate read-only agent (Claude Code's Explore type), which saw only the spec and none of our conversation, then checked it for contradictions and gaps. I fixed what your answers already settled and filled the smaller gaps. Two points are left that only you can decide, and they are my last questions.

**13. A parent has three children on the same trip. How do they pay by card?**
- **A. One payment for all of them (Recommended).** The parent enters their card once, and the system shares the money between the children. If they pay only part, they choose how much goes to each child. Refunds still work child by child.
- **B. A separate payment for each child.** This is simpler to build, and each payment belongs to one child. The parent enters their card three times, and the school may pay the card company's fixed fee three times.

**14. Does the school have its own web address, such as one ending in .ie, and do you know who manages it?** Parents will be asked to pay through a link in an email, so it should come from an address they recognise.
- **A. Yes, and we know who manages it.** The site and emails would use the school's own address. That person would need to change a few settings once, and I'd list those in the instructions. Please tell me their role, not their name.
- **B. Yes, but we don't know who manages it.** The build would start on a temporary address. Finding that person becomes an open question to settle before any real parent gets an email.
- **C. No.** A new address would be bought for a small yearly fee, and the school would tell parents about it before the first trip.

That makes 14 questions in total. Once you answer, I'll finish the spec and show you a short summary, the assumptions most worth checking and what the check changed, so you can approve it or ask for changes.

---

**User:**

13A. 14A, a parent who does our website looks after it.

---

**Skill:**

The spec is ready for you to approve: `specs/school-trips.md`. It's a little longer than I aim for, because the rules on money, refunds and privacy need the space.

**Summary**
- The office uploads the secretary's spreadsheet, sets up a trip and emails each parent a personal link from the school's own address.
- Parents answer yes or no and pay by card, in parts if they want, with one payment for several children. An unpaid amount never affects a child's place.
- If parents disagree, the child is marked for the office to resolve.
- Staff can record slips and cash, lower one child's price, send reminders, make refunds and print the teacher's list.
- Only the three of you sign in, and it runs on hosted services because nobody technical will look after it.

**Three assumptions worth checking**
1. **Separated parents (A10).** The page never says what the other parent answered or paid, but a parent could work it out from the amount still owed, or from payment being closed. If that isn't acceptable, each parent needs their own balance, which is a bigger build.
2. **The spreadsheet (A7).** I assumed one row per child, with name, class and up to two parents with emails. If yours differs, the upload step changes. Column headings alone, with no real names, would settle it.
3. **Reminders (A3).** They go out only when one of you presses a button, so you can leave a family out. If you want them sent automatically, a schedule has to be built.

**What the check changed**

A separate read-only agent (Claude Code's Explore type) read only the spec, before your last two answers were added. The main changes:
- **Late answers:** to ask parents again after the reply deadline, staff must first set a new one.
- **Refunds:** a refund no longer wipes out money that is still owed.
- **Trip changes:** a new date or destination clears the answers and asks parents again. For other changes, you choose.
- **Removed parents:** if a parent is taken off the spreadsheet, you decide whether their answer still counts.
- **Deleting old data:** staff confirm each deletion, and no real parent can be emailed until the school has set how long data is kept.
- **Your last two questions:** paying for several children at once, and the school's web address.

**To settle outside the build**
- **Before step 1, if possible:** whoever handles data protection for the school should say which service providers are acceptable and how long data may be kept. The build can start with made-up data, but the services might then have to change. You'll also be asked to agree the monthly cost before step 1.
- **Before real families use it:** the board of management needs to confirm what the school may charge, whose consent legally counts, and who opens the payment account.
- **Also before real use:** decide who you would call if the system itself breaks. Hosted services won't fix a fault in your own system.

Do you approve the spec, or would you like changes? Once you approve, I'll mark it approved and give you one line to start the build in a new session.
