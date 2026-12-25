**User:**

/spec-interviewer let customers cancel their own booking

---

**Skill:**

I've read the project. Here is how I understand the idea:

Customers who booked a pottery class can cancel that booking themselves from the "My bookings" page. This saves them from having to contact staff (my guess). It works if the booking shows as cancelled, any refund due goes back to their card without staff doing anything (my guess), and the first person on the waitlist is told a place is free.

The code already settles several points, so I won't ask about them:
- Cancelled bookings are kept and shown greyed out.
- Every cancellation is logged.
- A failed email never undoes a cancellation.
- Partial refunds are possible.
- The waitlist tells the next person but does not book for them.

One question first, because the next one depends on it.

**1. A customer cancels a class they have paid for. What do they get back?** If you already have a published cancellation policy, tell me what it says and I'll use that.

- **a) Full refund up to a deadline, nothing after it (Recommended).** I'd use 24 hours before the class unless you give another number. Build: one deadline check, and the page shows whether a refund is still due before the customer confirms.
- **b) A refund that shrinks as the class gets closer**, for example 100% up to 7 days before, 50% up to 24 hours before, then nothing. Build: several deadlines with percentages, partial refunds, and the exact amount shown before confirming.
- **c) Always a full refund, until the class starts.** Build: the simplest version, with no refund deadline. The studio carries the cost of last-minute cancellations.
- **d) Credit towards another class instead of money.** Build: much larger. It needs customer balances and a way to pay with credit when booking, and neither exists today.

Reply with a letter, or describe your own rule. If a correction to my summary is needed, add it to the same reply.

---

**User:**

a, but 48 hours. Our booking terms already say that: full refund up to 48 hours before, nothing after.

---

**Skill:**

Noted: a full refund up to 48 hours before the class and nothing after, matching your booking terms.

This is the last question, unless checking the finished spec turns up something only you can answer.

**2. It's the evening before the class, and a customer who can no longer come opens "My bookings". They are past the 48 hours, so no refund is due. What can they do?**

- **a) They can still cancel, without a refund, until the class starts (Recommended).** Build: the confirmation says clearly that no money comes back. The place becomes free, and the first person on the waitlist is told. The studio keeps the first payment and may sell the place again.
- **b) They can't cancel online any more.** Build: the cancel button is replaced by a note that the deadline has passed and to contact the studio. The place stays taken and the waitlist is not told, so it may sit empty.
- **c) They can cancel, and get their money back only if someone else takes the place.** Build: larger. Each late cancellation has to be linked to the booking that fills it, with a refund sent later and an extra email. It is also more generous than your current terms, so those would need changing.

Reply with a letter, or describe your own rule.

---

**User:**

a

---

**Skill:**

The spec is written and waiting for your approval: `specs/cancel-booking.md`

**Summary**
- Customers cancel their own upcoming bookings from "My bookings", after a confirmation that shows exactly what they get back.
- There is a full automatic refund up to 48 hours before the class. After that they can still cancel until it starts, but get nothing back.
- The booking stays on record, the place becomes free, and the first person on the waitlist is told.
- A booking is never refunded twice, even after a double click or if staff cancel the class at the same moment.
- Not included: staff cancelling for a customer, confirmation emails, and moving a booking to another class.

**The 3 assumptions most worth checking**
1. **The refund fails for a technical reason (A1).** The booking stays active and the customer has to try again. If they first confirmed before the 48 hours, they still get the full refund, even if the retry is later. If this is wrong, the app would cancel at once and retry the refund in the background, or judge each attempt by its own time.
2. **A customer cancels late without a refund, then staff cancel the whole class (A2).** That customer still gets nothing. If this is wrong, cancelling a class must also refund the late cancellations.
3. **A cancellation can't be undone (A4).** The customer books again if places remain. If this is wrong, the build needs an undo period, and the waitlist email has to wait until it ends.

**Two open questions**
- **Before building step 3 (the page itself):** the page templates, the sign-in code and the code that makes bookings are not in this project folder. Your developer needs to say where they are. Steps 1 and 2 can be built without them.
- **Before release:** a lawyer or consumer-law adviser should confirm that "nothing after 48 hours" is allowed as your terms word it, including the case in assumption 2.

**How the spec was checked**
A separate read-only agent (type `Explore`) that had not seen our conversation read the spec against your code. It raised three points:
- **Retrying after the deadline:** the spec contradicted itself when a refund failed in time and the customer retried too late. The first confirmation now counts, and its time is recorded before the refund is attempted.
- **Staff fixing failed refunds by hand:** the spec relied on this, but there is no staff tool for it. I removed it, because the app now handles the case itself.
- **The missing files:** this was already an open question. I made clearer that it also prevents checking that cancelled bookings free up a place.

I made these changes after the check and reread them myself. The agent has not seen the final version.

Do you approve the spec, or would you like changes?

---

**User:**

Approved.

---

**Skill:**

The spec is now marked `Status: Approved (2026-12-25)`. I haven't built anything.

To start the build, open a new session in the project folder and paste this line:

`Read specs/cancel-booking.md and build it in the order given under "Build order", checking each step before the next. Ask me before departing from the spec.`

Two things are still open:
- **Step 3 (the "My bookings" page) is blocked** until your developer says where the page templates, the sign-in code and the code that makes bookings are. Steps 1 and 2 can start now.
- **Before release**, have a lawyer or consumer-law adviser confirm the "nothing after 48 hours" rule, including when staff later cancel the whole class.
