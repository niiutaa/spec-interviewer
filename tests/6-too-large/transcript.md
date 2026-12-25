**User:**

/spec-interviewer a competitor to Airbnb

---

**Skill:**

Here is how I understand the idea. Please correct anything that is wrong.

You want a service where people list places to stay and travellers find and book them, as an alternative to Airbnb. It is for hosts and guests who are unhappy with Airbnb, for example with its fees or with how hard it is to find the right kind of place (my guess). It succeeds when real guests complete stays they booked through it (my guess).

All of Airbnb is too large for one build: it includes payments, payouts to hosts, refunds, messages, reviews, disputes and identity checks. I suggest starting with a website, not phone apps, for one town or region. Hosts there list places, and guests search by date and book. The project folder is empty, so I assume we start from zero.

**1. Which first version do you want?**
- **A. Demand test (Recommended).** Guests send a booking request and the host accepts or declines. The accepted dates are then blocked, and guest and host arrange payment themselves. No money passes through the site, so there are no payouts or refunds to build. It is the cheapest way to learn whether hosts and guests will come.
- **B. Real launch with payments.** Guests pay on the site, you keep a fee, and hosts are paid out. This adds a payment provider, host identity checks, cancellation and refund rules, and an admin area for problems. It is a much larger build, with legal and tax questions for a professional.
- **C. Demo to show or learn from.** It looks like the full booking flow, but with invented listings and test payments. There are no real users, so no host checks, payouts or admin area.

**2. Why would someone use this instead of Airbnb?**
- **A. It specialises in one kind of stay or traveller (Recommended),** such as pet owners, remote workers or wheelchair users. Listings get special details and search filters for that group. If you choose this, tell me which group. It is easier to stand out this way than by offering everything to everyone.
- **B. It costs less.** Hosts pay a fixed price or a very low fee, and guests see the full price from the start. The build centres on host plans and clear price breakdowns.
- **C. The places are hand-picked.** Hosts apply, and you approve each place before it appears. This adds an application form, a review queue and quality rules.
- **D. Something else.** Tell me in your own words.

You can reply briefly, for example "1A, 2A, pet owners", or in your own words. If you are unsure, say "you decide" and I will take the recommended option and mark it as an assumption. Say "enough" at any time and I will stop asking and write the spec.

---

**User:**

1B, a real business. I want to take payment on the site and keep 8% from the first booking. 2A, people travelling with dogs, especially big ones or more than one. France, in French and English.

---

**Skill:**

Thanks. This is what I now have:

- **Business:** a real booking site for places to stay anywhere in France, in French and English.
- **Guests:** people travelling with dogs, especially large dogs or more than one.
- **Money:** guests pay on the site. I read "8% from the first booking" as 8% of every booking, starting from day one, not only a guest's first booking. Tell me if that is wrong.

The next three questions decide most of the payment and booking work.

**3. A guest with two large dogs picks a place and dates. When is the booking confirmed?**
- **A. When the host accepts (Recommended).** The guest describes their dogs and the amount is reserved on their card. The host has 24 hours to accept, and the guest is only charged if they do. This adds accept and decline steps, reminders and expiry. Hosts keep control over which dogs come, which may make them more willing to list.
- **B. Immediately.** Each host sets limits on the number and size of dogs. If the guest's dogs fit, they pay and the booking is confirmed. There is no waiting step, but the dog rules must be precise enough for the site to check.
- **C. Each host chooses A or B.** This is the most flexible, but both paths must be built and tested.

**4. A guest cancels ten days before arrival. Who decides how much they get back?**
- **A. One rule for the whole site (Recommended).** For example, a full refund up to a set number of days before arrival, and nothing after that. The site calculates every refund the same way. If you choose this, tell me the rule you want, or I will propose one.
- **B. The host picks from two or three ready-made policies,** such as flexible or strict. This adds a choice for each listing, and the policy must be shown and saved with each booking.
- **C. You decide each case yourself.** The site only collects cancellation requests, and you approve each refund in the admin area. There is less to build, but more daily work and less certainty for guests.

**5. A dog scratches a door and the host wants 300 euros. What does your site do?**
- **A. It handles a claim (Recommended).** The host sends photos within a set time, the guest can reply, and you decide. The site then charges the guest's saved card up to a limit they agreed to when booking. This adds a claims process and an admin screen. The later charge can fail, so some claims may go unpaid.
- **B. It takes a refundable deposit.** The guest pays it with the booking and gets it back after the stay unless the host makes a claim. This needs the same claims process plus deposit handling. The money is more certain, but guests pay more up front.
- **C. It stays out of it.** Host and guest settle it themselves, so there is no claims process to build. Some hosts may hesitate to accept large dogs.

You can answer briefly, for example "3A, 4A full refund up to 7 days before, 5C". "You decide" and "enough" still work. That makes 5 questions of at most 10.

The legal and tax points, such as handling other people's money, tourist tax and host registration in France, will go in the spec as open questions for a professional. I will not guess at them.

---

**User:**

Yes, 8% of every booking, out of the host's side. 3A. 4A, full refund up to 14 days before arrival, 50% after that. 5A, but don't charge anyone automatically, the guest has to agree to pay. It's only me running it.

---

**Skill:**

All clear. This is how I read your answers:

- **Your 8%:** it comes out of the host's payout. A guest who books a 500 euro stay pays 500 euros, and the host receives 460.
- **Cancellation:** the guest gets everything back up to 14 days before arrival, and 50% after that.
- **Damage claims:** no card is kept for this. The host sends photos and an amount, and the guest agrees or refuses. If they agree, they pay through the site. If they refuse, nothing is charged, the claim closes, and both sides keep the record (my guess).
- **You run it alone:** the site handles requests, refunds and payouts by itself, and you only step in when something goes wrong.

I have two more questions. Both affect how places and dates are stored, which is hard to change later.

**6. What will hosts rent out on your site at the start?**
- **A. One place at a time (Recommended),** such as a house, a flat, a cabin or a private room. Each listing has its own calendar and can be booked by one party at a time. A host can still have several listings. This is the simplest version.
- **B. Also groups of identical places,** such as a campsite with 20 pitches or a hotel with 10 similar rooms. One listing then holds a number of units, and the site counts how many are free each night. This affects search, booking and the host's calendar.

**7. Where do your first hosts take bookings today?**
- **A. On Airbnb, Booking.com or similar, and they will stay there.** The site must exchange calendars with those services, so that a date booked in one place is blocked in the others. These exchanges run with a delay, so a small risk of double bookings remains, and the spec must say what happens then.
- **B. By phone, email or their own website.** Hosts block dates by hand in your calendar, and nothing is connected to other services.
- **C. You don't know yet, or have no hosts lined up.** I would specify the manual calendar first and list calendar exchange as the first thing to add. The risk is that hosts who also use Airbnb must update two calendars.

You can answer briefly, for example "6A, 7A". That makes 7 questions of at most 10. Unless your answers raise something new, I will write the spec next.

---

**User:**

6A. 7C, no hosts lined up yet.

---

**Skill:**

The spec is ready for you to review:

`specs/dog-friendly-stays.md`

**Summary**
- It describes a website in French and English for places to stay in France that welcome dogs, especially large dogs or several.
- The host has 24 hours to accept a request, and the guest is charged only then. The host is paid shortly after arrival, minus your 8%.
- Guests get a full refund up to 14 days before arrival and 50% after that. Damage is paid only if the guest agrees.
- You run it alone, with an admin area for problems. Calendars are kept by hand, and calendar exchange with Airbnb is the first thing to add later.
- Reviews, on-site chat, and cleaning, dog or seasonal prices are left out. All except dog prices are common on booking sites, so tell me if you want any of them from the start.

**Three assumptions to check**
1. **Payment costs come out of your 8% (A13).** You also pay them on refunds and damage claims, so you keep less than 8%. If that is wrong, the fee must rise or the costs must be passed on to hosts or guests.
2. **There is no automatic refund from the arrival day on (A8).** This covers no-shows and guests who leave early, though you can still refund them by hand until the host is paid. You said "50% after that", but not whether it continues after arrival. If it does, the refund and payout rules change.
3. **Each listing has one nightly price (A6).** Hosts cannot charge extra for dogs, cleaning or high season. If they should, listings, search and totals all change.

**How it was checked**

An Explore agent, which can read files but not change them, reviewed the spec without seeing our conversation. These changes came from its review:
- If you cancel a booking before the host is paid, the guest gets everything back.
- Hosts can no longer cancel from the arrival day on.
- Blocking a host now pauses their payouts.
- After any partial refund, your 8% applies only to what the guest still pays.
- Guests can book up to 12 months ahead.
- Payment work now waits until you know how long guests' money may be held.
- I corrected some wording that did not match, such as which questions must be answered before launch.

**What open questions block**
- **Step 4 (booking requests and payments):** ask a payment provider and a lawyer whether, and for how long, the site may hold guests' money before a stay (Q1). Steps 1 to 3 can start without this.
- **Step 9 (launch):** the questions on taxes, data, listing rules and terms need an accountant, a privacy adviser and a lawyer (Q2 to Q5). You choose the name and web address (Q6).

You have no hosts lined up yet, and the site is of little use without them. Talking to some while steps 1 to 3 are being built would also test the price and dog rules.

Do you approve the spec, or would you like changes? Once you approve, I will mark it as approved and give you the line that starts the build in a new session.
