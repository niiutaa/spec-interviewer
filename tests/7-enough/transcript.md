**User:**

/spec-interviewer a booking page for my dog grooming business

---

**Skill:**

Here is how I understand your idea. Please correct anything that's wrong.

You want a web page where dog owners can book a grooming appointment with your business. It should save you arranging times by phone and message (my guess). It works if an owner can book from their phone without contacting you, and you never end up with two dogs in the same slot (my guess).

I have three questions to start with. You can reply with something like "1B, 2A, 3C", or answer in your own words.

**1. Where do you keep track of appointments today?**
- **A. On paper, in messages or in my head.** The page would come with its own appointment diary. You would also enter phone bookings there, so that it knows which times are taken.
- **B. In a calendar app such as Google, Apple or Outlook.** The page would read your calendar to find free times and add new bookings to it. You would keep using the calendar as you do now.
- **C. In booking or salon software (please tell me which).** I would first check whether it already offers online booking. If it does, you may only need a page that shows your services and leads into it, which is a much smaller job.

**2. Who does the grooming, and where?**
- **A. One groomer at a fixed place.** There would be one list of free times, and each booking would block that time for everyone else.
- **B. Several groomers at a fixed place.** Each groomer would have their own hours and bookings, so two or more dogs could be booked at the same time.
- **C. I travel to the customer.** The page would also ask for the address, check that it is in the area you cover, and leave travel time between appointments.

**3. Do you already have a website?**
- **A. No.** The page would stand on its own, so it would also need to show your services, prices, location and contact details.
- **B. Yes, and the booking page should be part of it.** It would match your site's look and cover only booking. Please tell me the address and what the site is made with, if you know (for example Wix, Squarespace or WordPress), because that limits what can be added.
- **C. I only have a social media or Google business page.** The page would stand on its own as in A, but be designed mainly for people who tap a link there on their phone.

After this I'll have a few more questions, for example about whether bookings are confirmed automatically. If you're unsure about one, say "you decide". Say "enough" whenever you want me to stop asking and write the spec.

---

**User:**

1A, a paper diary. 2A, just me. 3A. Enough, just write it.

---

**Skill:**

The spec is written: `specs/dog-grooming-booking.md`. It is a draft until you approve it, and nothing has been built.

**Summary**
- A public page shows your services, prices, hours and location. Customers book there without an account.
- A private online diary replaces your paper one. You add phone bookings there too, and block time off.
- Customers are only offered times that are free, so two of them can't book the same slot.
- You and the customer both get an email about each online booking, and customers can cancel through a link in theirs.
- You can change services, prices and hours yourself, without a developer.

**Three assumptions to check**
1. **Durations include cleaning up and handing over the dog**, so one appointment can start as soon as another ends. If that's wrong, a gap between appointments is added.
2. **Each booking is for one dog.** If that's wrong, the form takes several dogs and adds up their times.
3. **Customers can book from 24 hours to 8 weeks ahead**, with start times every 30 minutes. If that's wrong, only those numbers change.

**Questions left open because you said "enough"**

The first two don't stop the build, but they are costly to change later, so it's best to answer them before it starts:
- **Are bookings confirmed at once, or do you approve them first?** Until you decide, they are confirmed at once.
- **Do price and time depend only on the dog's size, or also on breed or coat?** Until you decide, there are three sizes.

Two smaller ones can wait. Until you decide, customers pay in person and can cancel online up to 24 hours before.

These must be settled before step 5, when the site goes live:
- **Your real details:** business name, services, prices, durations, size limits, hours, contact details, currency and time zone, and whether your exact address should be public.
- **Hosting, email service and web address:** the builder proposes these with monthly costs, and you approve them.
- **Privacy notice, and how long customer details are kept:** ask a privacy adviser or your data protection authority.
- **Vaccination, health and behaviour rules, and liability terms:** ask your insurer, a vet and a legal adviser.

**How it was checked**

A separate read-only agent (type: Explore), which saw only the spec and not our conversation, looked for contradictions and gaps. As a result, the spec now:
- keeps your public location separate from your exact address, in case you work from home
- says exactly what happens when you delete a customer's details, including in backups
- lets you describe what small, medium and large mean
- lets you edit the business name, currency, time zone, house rules and privacy notice
- allows back-to-back appointments
- tells customers the truth if their connection drops while booking
- lists hosting and its cost as an open question, and says which open questions could mean extra building

Do you approve the spec, or would you like changes? You can also answer any of the open questions now, and I'll update it.
