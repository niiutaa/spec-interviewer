# Test 3: transcript

**User:**

/spec-interviewer let customers cancel their own booking

---

**Skill:**

Here is how I understand the idea. Please correct anything that is wrong while you answer.

Customers who are signed in can cancel one of their own upcoming bookings from the "My bookings" page, without having to contact the studio (my guess: today they ask staff to do it). The booking stays visible, greyed out, and the first person on the waiting list is told by email that a place is free. It works if customers can cancel without staff help, any refund goes out automatically, and freed places get a chance to be filled (my guess).

The code already settles several points, so I won't ask about them: bookings are marked as cancelled and never deleted, the change is logged, emails are queued and retried, and the waiting list notifies people but does not book for them. Partial refunds are possible, but there is no rule yet for customer cancellations. The only existing rule is a full refund when staff cancel a whole class.

**1. When a customer cancels in good time, what do they get back?**
- **A. The full amount, back to their card (Recommended).** Uses the refund function you already have.
- **B. The amount minus a cancellation fee.** Also a card refund, but the fee must be shown before they confirm. Tell me the fee, fixed or a percentage.
- **C. Credit for a future class.** No card refund. This is a noticeably larger project: the system has no credits today, so it needs balances and a way to pay with them.

**2. What happens when a customer cancels late, close to the start of the class?**
- **A. They can still cancel until the class starts, but get nothing back (Recommended).** The page warns them before they confirm, and the place is still freed for someone else.
- **B. They can no longer cancel online.** The button disappears after the deadline and they have to contact the studio.
- **C. They get part of the money back.** Tell me how much. The page shows the amount before they confirm.
- **D. There is no "late".** The same rule as in question 1 applies until the class starts.

For A, B or C, also tell me how many hours before the class "late" begins. I suggest 48 hours, to leave time to fill the place. If you already publish a cancellation policy, give me its rule and I'll use that instead.

You can reply briefly, for example "1A, 2A, 48 hours", or answer in your own words.

---

**User:**

1A, 2A, 48 hours. Our booking terms already say that: full refund up to 48 hours before, nothing after.

---

**Skill:**

The spec is ready for your review: `specs/cancel-booking.md`

**Summary**
- Customers cancel their own upcoming bookings from "My bookings", after a confirmation page showing the exact refund.
- They get a full card refund up to 48 hours before the class. After that they can still cancel until it starts, with no refund.
- If the refund fails, the booking stays active and they can try again. Money is never refunded twice.
- Each cancellation is logged, confirmed by email, and offered to the first person on the waiting list.

**How it was checked**

A separate read-only `Explore` agent read only the spec and the code, without our conversation. I made these changes as a result:
- **Interrupted refunds:** the spec now says what happens if a refund is interrupted or refused and the customer tries again. This allows a small database addition.
- **Double refunds:** the existing refund and class-cancellation code can record a refund twice, or stop partway, if staff cancel the class at the same moment. The spec now allows limited fixes there.
- **Payments outside Stripe:** a rule now covers bookings that weren't paid by card.
- **Freed places:** if booking creation still counts cancelled bookings as taken, that must be fixed before release.
- **Missing code:** the builder must stop and ask instead of inventing the missing parts described below.

**Assumptions most worth checking**
1. **If the refund fails, the booking is not cancelled (A3).** If you would rather cancel at once, the build needs a way to follow up failed refunds.
2. **All paid bookings went through Stripe, or nearly all (A5).** Any others can't be cancelled online while a refund is due, and the customer is told to contact the studio. If you often take cash, staff need a way to see and pay those refunds.
3. **A customer who cancelled late gets nothing, even if staff later cancel the whole class (A4).** If they should be refunded then, class cancellation must change too.

**One open question blocks steps 3 and 4, and the release.** The page templates, sign-in, booking creation and email worker are not in this project folder. Steps 1 and 2 can be built and tested without them, but customers can't use the feature until that code is available. Where is it?

Do you approve the spec, or would you like changes? You can approve it now and answer the open question later. Once you approve, I'll mark it as approved and give you the line to start the build in a new session.
