# Test 6: transcript

**User:**

/spec-interviewer a competitor to Airbnb

---

**Skill:**

I'll interview you, then write a spec you can approve. I won't build anything. The project folder is empty, so I'm treating this as a new product.

**What I understand so far**

You want a marketplace where hosts list places to stay and guests find and book them, as an alternative to Airbnb. It is for hosts and travellers who are unhappy with Airbnb's fees, rules or choice of places (my guess). Success is hosts listing real places and guests completing stays through it (my guess).

Please correct anything that's wrong there.

**This is too big for one build**

Airbnb also has payouts, reviews, disputes, identity checks, dynamic pricing and mobile apps. I suggest this first version, as a website that also works on phones:
- Hosts list a place with photos, a nightly price and a calendar.
- Guests search by location and dates, then ask to book.
- The host accepts or declines, and accepted dates are blocked so they can't be booked twice.

Reviews, disputes, dynamic pricing and mobile apps would come later. Question 3 is about how much of the money side to include.

**Questions (3 of at most 10)**

**1. What is this for?**
- a) A real business: it needs real accounts, a way to handle problem listings, and legal and tax questions answered before launch.
- b) A prototype to show investors, partners or early hosts: the main screens work, with sample listings and no real bookings.
- c) A learning or portfolio project: a complete working app, but with sample data and no real money.

**2. Why would someone use this instead of Airbnb?**
- a) It focuses on one region or one kind of stay, such as cabins, pet-friendly homes or long stays (Recommended, because a small marketplace fills up more easily). Listings and search are built around what matters for that niche. Please tell me which one.
- b) It costs less: for example, hosts pay a flat subscription instead of a cut of each booking. That means building host plans and billing, and showing clear price comparisons.
- c) It is more trustworthy: every host or place is checked before going live. That means building an application, review and approval process.
- d) Something else: tell me in your own words.

**3. In the first version, how far should a booking go?**
- a) Request and accept only (Recommended). The guest and host arrange payment between themselves. This is the smallest build, but you can't take a cut of bookings, and guests have less protection.
- b) Payment on the site. The guest pays when the host accepts, and the host is paid out later. This adds a payment provider, refunds, cancellation rules and host payouts, so it is a much larger build. If you chose 1b or 1c, it would run in the provider's test mode.
- c) Enquiries only. Guests message the host and they agree everything elsewhere. There is no booking record, and hosts update their calendars by hand.

You can reply briefly, for example "1a, 2a cabins in Scotland, 3a", or in your own words. "You decide" is fine for any of them, and "enough" stops the questions.

---

**User:**

1a, a real business. 2a, people travelling with dogs, especially big ones or more than one. 3b, I want to take payment on the site and keep 8% from the first booking, otherwise it isn't a business.

---

**Skill:**

That's clear: a real business for people travelling with dogs, especially big dogs or several, with payment on the site and 8% kept from the first booking.

**Taking payment makes this a much larger build.** It adds a payment provider, host payouts, refunds and cancellations. To keep the first version realistic, I suggest one simple path:
- The host accepts, the guest pays the full amount, and the host is paid after check-in.
- Split payments, changes to paid bookings, discounts and automatic pricing come later.

Tell me if you need any of those from day one. Holding guests' money, taxes and short-let rules need a qualified person, so I'll list them in the spec as open questions rather than guess.

**Questions (6 of at most 10 after this round)**

**4. Where will the first listings be?**
- a) One country (Recommended). One currency, one set of rules and one payout setup. Please tell me which country, and the region if you're starting smaller.
- b) Several countries from the start. This adds multiple currencies, payouts across borders, and different tax and letting rules for each country. Please tell me which ones.

**5. A stay costs 100 a night. Who pays your 8%?**
- a) The host (Recommended). The guest pays 100 and the host receives 92. The price in search is the price paid, which is a simple contrast with sites that add a guest fee.
- b) The guest. The guest pays 108 and the host receives 100. This may attract hosts more easily, but the fee has to be included or clearly shown wherever a price appears.
- c) Split between them, such as 4% each. Both sides see a fee, and both amounts need explaining and calculating.

In all three, the payment provider's own charges would come out of your 8% unless you tell me otherwise, so you would keep less than 8%.

**6. Someone is travelling with two Great Danes. What should search show them?**
- a) Only places that accept those dogs (Recommended). Guests enter how many dogs they have and each one's size. Hosts set the number and sizes they take, and anything that doesn't fit is hidden.
- b) Every dog-friendly place, with its dog rules clearly shown. This is simpler to build and shows more results, but guests must check the rules and may still be declined.
- c) Only places that take any size and at least two dogs, because that is the site's entry rule. Search is simpler and the promise is stronger, but fewer hosts will qualify.

As before, short answers are fine, such as "4a Ireland, 5a, 6a".

---

**User:**

4a, France, in French and English. 5a. 6a.

---

**Skill:**

Noted: listings in France, the site in French and English, prices in euros, 8% taken from the host's side, and search that only shows places accepting the guest's dogs.

This should be the last main round. After it I'll write the spec and have it checked, which may raise a few small follow-ups.

**Questions (9 of at most 10 after this round)**

**7. A guest's two dogs chew through a sofa. The host says it will cost €600. What does the site do?**
- a) It handles the claim, but holds no deposit (Recommended). The host sends photos and an amount within a set time, the guest replies, and the guest can pay an agreed amount through the site. If they disagree, your team can see the evidence and help, but the site doesn't force a payment.
- b) It takes a deposit. The host sets an amount, which is secured before the stay and released afterwards unless there is a claim. Hosts get stronger protection, but guests face a higher upfront cost, and your team must decide disputes over the money.
- c) It stays out of it. Host and guest sort it out themselves, and the site only gives them a way to message each other. This is the smallest build, but may put off hosts who are nervous about big dogs.

**8. A guest has paid €500 and cancels 10 days before arrival. Who decides what they get back?**
- a) One rule for the whole site (Recommended). For example, a full refund up to 7 days before arrival and 50% after that. It's the simplest to build and explain. Tell me if you want different numbers.
- b) The host picks from three policies: flexible, moderate or strict. Hosts get more control, but each listing needs its policy shown, and refunds are calculated differently for each one.

In both cases, if the host cancels, the guest gets everything back.

**9. A new host finishes their listing. When can guests see it?**
- a) After someone on your team approves it (Recommended). You check the photos, address and dog rules first. This needs a review screen and some of your time for every listing, but helps prevent fake listings while the site is new.
- b) Immediately. Guests can report a problem and your team can take the listing down. Hosts get started faster, but a fake or misleading listing could take a booking before anyone notices.

Short answers are fine, such as "7a, 8a, 9a".

---

**User:**

7a, 8a with 14 days instead of 7, 9a. For now "the team" is just me.

---

**Skill:**

I've drafted the spec and had it checked by a separate read-only agent that had seen none of our conversation. I've fixed the gaps I could settle from your answers or with a sensible default. One is about your money, so I need your decision before I finalise the spec.

**Last question**

**10. A guest books a week. The host is paid 24 hours after check-in. On day 3 the heating fails and the guest has to leave. Who pays for a refund?**

The site can hold back the host's money only if the guest reports the problem before the host is paid.

- a) The host, out of future earnings (Recommended). You decide the refund amount and the guest is paid straight away. The site then recovers the host's share from their next payouts. This means tracking what each host owes, and you bear the loss if they never host again.
- b) The host, because they're paid later. The host is paid 24 hours after checkout instead, so refunds during the stay come from money not yet sent. This is simpler and safer for you, but hosts wait longer, which may put some off, especially for long stays.
- c) Nobody, through the site. Once the host is paid, you can help the two sides talk, but any refund is between them. This is the smallest build, but gives guests the least protection. Whether you're allowed to do this would go on the list for your lawyer.

You can just reply "10a", "10b" or "10c". I'll then finish the spec and show you where it is, a short summary, what the check changed, and the assumptions most worth checking before you approve it.

---

**User:**

10b. Safer for me, I'll explain it to hosts.

---

**Skill:**

The spec is finished, with your 10b answer included. It's a draft until you approve it, and nothing has been built.

**Spec:** `specs/dog-stays.md`

It runs to about 2,250 words, longer than I aimed for, mostly because of the payment, refund and claim rules.

**Summary**
- A booking website for France, in French and English, for people travelling with dogs, especially big dogs or several.
- Search shows only places that accept the guest's number and sizes of dogs. You approve every new listing.
- The host accepts, then the guest pays. You keep 8% from the host's side, and the host is paid 24 hours after checkout.
- Guests get a full refund up to 14 days before arrival and 50% after that. If the host cancels, they get everything back.
- Damage claims go through the site, with no deposit and no forced payment. You run everything from admin pages.

**How it was checked**

A separate read-only agent (Claude Code's Explore type) read an earlier draft without seeing our conversation. I haven't had it recheck the later changes, including 10b. Its findings led to these changes:
- **Refunds after payout:** this became question 10. Hosts are now paid after checkout, and the site gives no refunds once they've been paid.
- **Cancellations:** hosts can cancel only before check-in. After a late guest cancellation, the host's share is sent on the original payout date.
- **Damage claims:** a disputed claim can be settled at a lower amount, and you're alerted if a guest agrees but doesn't pay.
- **Listings:** more changes now need your approval, and later edits don't affect paid bookings. A listing with a paid booking ahead can't be deleted.
- **Launch:** the draft disagreed with itself on what must be answered first. It now says all five open questions.

**Assumptions most worth checking**
1. **You keep less than 8%.** The payment provider's charges come out of your share, and I assumed Stripe Connect. If you need a full 8%, the fee or who pays those charges must change.
2. **The 8% applies to the whole price.** That includes any cleaning or dog fees, and the half kept after a late cancellation. If not, the fee and refund calculations change.
3. **Hosts who also list on Airbnb block those dates by hand.** If that risks too many double bookings, calendar sync needs to join the first version.

**Before launch**

Five open questions need a lawyer, accountant, insurer or the payment provider. They cover holding guests' money, taxes, privacy, letting rules, and dog breed rules and insurance. They block **step 9**, public launch and real payments. Steps 1 to 8 can be built in test mode.

Ask the first one early: **how long may you hold guests' money?** Someone may pay months before their stay, and hosts are paid only after checkout. A limit there could change when guests pay.

**Do you approve the spec, or would you like changes?** Once you approve, I'll mark it as approved and give you one line to start the build in a new session.
