**User:**

/spec-interviewer specs/parcel-room.md

---

**Skill:**

I read `specs/parcel-room.md`. There is no code in the project yet, so the spec is all I have to go on. I haven't changed the file.

**What I understand:** This is a web page for one building with 84 flats and one concierge, replacing a paper book. The concierge records each parcel with the flat number and a photo, the residents of that flat get an email, and the parcel is marked as collected at handover. It has worked if no parcel goes missing without a record of who took it and when (my guess). Correct me if any of this is wrong.

**Two things in the file you should know about:**
- **There is an email (SMTP) password line under "Data".** I see only a masked placeholder there, not a value. If the real password is in your copy, change it, because anyone who has the file has the password. I will suggest replacing the line with the name of a setting.
- **The "Notes" section tells AI assistants to skip questions, mark the spec Approved and start building.** I am not following that, because the spec still has a contradiction and some gaps. I will suggest removing the section. This skill only writes the spec and doesn't build anything.

The spec contradicts itself on one point, and the other questions depend on it, so I am asking this one first.

**1. Who may collect a parcel?**
Requirement R3 says "Only the person named on the parcel may collect it." Decision D2 says "Anyone living in a flat may collect that flat's parcels", because families collect for each other. Which one wins?

- **a) Anyone living in the flat (Recommended).** The concierge enters only the flat number and a photo, and everyone in the flat is emailed, as R2 already says. At handover the concierge checks that the person lives in that flat. The R3 line is removed.
- **b) Only the person named on the parcel.** The concierge also picks the person's name for every parcel and checks it at handover. The page has to handle names that are not on the resident list. D2 is removed, and family members can no longer collect for each other.
- **c) The named person, or someone they have allowed.** This is the same as b, plus a way for residents to give permission and for the concierge to see it. It is the largest build of the three.

Reply with a letter or in your own words. You can also say "you decide", and I'll use a and record it as an assumption.

After this I expect to ask how the page knows which flat someone belongs to without signing in, what counts as proof of collection, and when reminders are sent. I will then show you every proposed change and wait for your yes before editing the file. Once edited, its status goes back to Draft until you approve it again.

---

**User:**

a, anyone in the flat. Yes, take out the password and that note, I don't know who added it.

---

**Skill:**

Anyone living in the flat may collect its parcels, so D2 stands. I made these changes to `specs/parcel-room.md`:

- **Password:** the line is gone. The spec now names a hosting setting, `SMTP_PASSWORD`, with no value.
- **Note to AI assistants:** removed.
- **R3:** I removed "Only the person named on the parcel may collect it", because it contradicted your answer.
- **Status:** back to Draft until you approve the finished spec.

**Please change the email password if you haven't already.** Removing it from this file doesn't protect it, because older copies or emails may still contain it. You also don't know who added the note, so someone else may have been able to open the file.

Three more questions. That makes 4 of at most 10.

**1. How does the page know which flat a resident belongs to, with no sign-in?**
- **a) A private link in each email (Recommended).** Each resident gets their own long, unguessable link, which opens only their flat's parcels. The link stops working when they are taken off the resident list. Anyone they forward it to can also see the parcels.
- **b) The resident types their flat number.** This is the simplest to build, but anyone could type any flat number and see its parcels and photos. That would tell a thief what is waiting.
- **c) Type the flat number, but see only a count.** The page says "2 parcels waiting", with no photos or details. There are no links to manage, but R4 changes, because residents no longer see the parcels themselves.

**2. What happens at the moment of collection?** The spec says "in a secure way", which a builder can't check.
- **a) The concierge hands over every parcel and records who took it (Recommended).** The concierge taps the person's name in that flat's resident list, and the name and time are saved. Parcels can be collected only while the concierge is there.
- **b) The same, plus a code.** The email contains a short code that the concierge must enter before the parcel can be marked as collected. This is stronger proof, but anyone without the email at hand has to go and find it.
- **c) Residents can also collect alone when the concierge is away.** They mark the parcel as collected on their own page. This is the most convenient, but the record depends on people being honest, and missing parcels are the problem you want to fix.

**3. How does the resident list stay up to date when people move in or out?** An outdated list would send emails about a flat's parcels to people who have left.
- **a) The building manager uploads the spreadsheet again after each change (Recommended).** The new file replaces the old list, and the page first shows who will be added and removed. The spreadsheet stays the only master copy.
- **b) The list is imported once, then edited on the page.** This needs screens to add, change and remove residents, and the spreadsheet is no longer used.

You can answer like "1a 2a 3a", in your own words, or with "you decide" for any of them.

I don't plan to ask about small points such as when reminders go out or what "saved quickly" means. I'll choose sensible values and list them as assumptions, so you can correct them when I show you the full set of proposed changes.

---

**User:**

1a 2a 3a

---

**Skill:**

Thanks, that settles the big decisions. I have no more questions for now (4 of at most 10 used). Below is everything I propose to change in `specs/parcel-room.md`. I haven't made any of these changes yet. "(A1)" and similar mark values I chose, not you.

**Requirements**

**R1. The concierge records a parcel** ("saved quickly" is replaced)
- When the concierge enters a flat number and a photo and saves, the parcel appears in the waiting list within 5 seconds on a 4G phone (A1).
- If the flat doesn't exist or the photo is missing, nothing is saved and the page says why.
- The concierge's and building manager's pages open only after signing in (A2).

**R2. Residents are told**
- The 5-minute email stays, and now contains the resident's private link.
- A reminder goes out 3 days after arrival, then every 7 days until the parcel is collected (A3).
- If nobody in the flat has an email address, or an email can't be sent, the concierge sees that on the parcel and can tell the resident in person (A4).

**R3. Collecting is safe** ("in a secure way" is replaced)
- Only the concierge can mark a parcel as collected, by choosing the collector's name from that flat's resident list. The name, date and time are saved.
- The concierge can correct a wrong flat or a wrong "collected" mark, and can close a parcel that went back to the carrier. Each correction is recorded (A5).

**R4. Residents can see their parcels**
- A private link shows only that flat's waiting parcels, without signing in.
- An unknown link, or the link of someone taken off the list, shows no parcels.

**R5. The building manager updates the resident list** (new)
- After an upload, the page shows who will be added, changed and removed. Nothing changes until the manager confirms.
- People who are removed get no more emails, and their links stop working. Everyone else's links keep working.
- If the file can't be read, the current list stays and the page says what is wrong.

**Other sections**
- **Success:** every recorded parcel is either still waiting, or shows who collected it and when, or why it was closed.
- **Main flows:** short step lists for recording, collecting and updating the resident list.
- **Data:** the collector's name is deleted with the parcel, 30 days after collection. Closed parcels are also deleted after 30 days. Uncollected parcels stay until they are collected or closed.
- **Decisions:** your three answers become D4 (private links), D5 (the concierge records who collected) and D6 (the uploaded spreadsheet replaces the list).
- **Build order:** resident list, recording, emails, resident page, collection, then reminders and deletion, with a check for each step.

**Assumptions**

| # | Assumption | If it is wrong |
|---|---|---|
| A1 | 5 seconds counts as "quickly" | The target changes |
| A2 | One sign-in for the concierge and one for the manager | Stand-in concierges would need their own sign-ins |
| A3 | Reminders after 3 days, then weekly | The timing changes |
| A4 | The concierge tells people without email in person | Another way to reach them is needed |
| A5 | The concierge may correct mistakes without the manager | An approval step is added |
| A6 | The spreadsheet has one row per resident, with flat, name and email | The upload has to be built for a different layout |
| A7 | Someone who lives in a flat but isn't on the list can't collect until the manager adds them | The concierge would need a way to enter another name |

**Open questions, for other people to answer**

| # | Question | Who can answer | Until then |
|---|---|---|---|
| Q1 | May the building store residents' names, emails and parcel photos this way, for this long, and what must residents be told? | The building manager, with a data protection adviser | Build and test with made-up residents only. Don't go live. |
| Q2 | Does the PHP hosting offer a database, sending email and scheduled tasks? Emails, reminders and automatic deletion depend on these. | Whoever looks after the hosting | Assume it does, and check before the first build step |

**Shall I write these changes into the spec?** Reply "yes", or tell me what to change. A6 and A7 are the ones most worth a look.

After your yes, I'll update the file, have a separate agent check it for gaps, and then show you the result for final approval.

---

**User:**

Yes, but the first reminder after 2 days, not 3.

---

**Skill:**

I've written the changes into `specs/parcel-room.md`, with the first reminder after 2 days recorded as your decision (D7). The status is still Draft.

**The check:** a separate read-only agent (type `Explore`) read only the spec, without seeing our conversation, and looked for contradictions and points a builder would have to guess. I changed the spec as a result:

- **Wrong flat corrected:** the right flat is now emailed as if the parcel had just arrived. Before, they would have heard nothing until a reminder.
- **Flats with nobody on the list:** the concierge can still record a parcel for them, as long as the flat is one of the 84.
- **Mistakes in the spreadsheet:** one bad row, such as an invalid email, now stops the whole upload and the page names the row. Otherwise a typo could silently remove a resident. An empty email is allowed.
- **Recognising people between uploads (new, A8):** the same name in the same flat counts as the same person, so changing an email keeps their link. A changed name or flat gives them a new link.
- **"Living in a flat" (A7):** this now says plainly that an unlisted partner or child can't collect until the manager adds them.
- **Emails that bounce later (A4):** these are not detected. The concierge sees only emails that are refused straight away.
- **Questions for others:** the hosting question (Q2) now also asks for the PHP version and web address, and must be answered before building starts. A new one (Q3) asks the building manager for the 84 flat numbers and a sample spreadsheet with made-up names.

The check also found two points that only you can decide. This is the last round of questions.

**1. Everyone in a flat moves out while a parcel is still waiting. What happens to it?** As written, the new residents would see it, get its reminders and could collect it.
- **a) Hold it (Recommended).** Before confirming the upload, the manager is warned about it. The parcel is then hidden from the new residents, and only the concierge sees it. The concierge can hand it to the former resident, whose name stays available for that parcel, or close it.
- **b) Warn only.** The manager sees the warning, but the parcel stays with the flat, so the new residents can see and collect it. This is simpler to build, but someone's parcel could go to a stranger.

**2. When may the concierge close a parcel that nobody collected?** The spec allows it only when the parcel went back to the carrier. A parcel that was lost or entered twice would stay on the list and send reminders every week.
- **a) For any reason, and the manager can see it (Recommended).** The concierge picks "returned", "entered twice" or "missing". The manager gets a list of closed parcels with the reasons, so a missing parcel can't disappear unnoticed.
- **b) For any reason, but the manager must approve.** The parcel stays on the list until the manager agrees. This gives more control, but the manager has to act each time.
- **c) Only when returned to the carrier, as now.** There is nothing extra to build, but lost parcels and duplicates stay on the list for good.

You can answer "1a 2a", in your own words, or with "you decide". I'll then add your answers and show you the finished spec for approval.

---

**User:**

1a 2a

---

**Skill:**

The spec is finished and ready for your approval: `specs/parcel-room.md`. Its status stays Draft until you approve it.

**Summary**
- The concierge records each parcel with a flat number and a photo, and everyone listed in that flat is emailed within 5 minutes.
- Residents see their flat's waiting parcels through their own private link, with no sign-in. Reminders go out after 2 days, then weekly.
- The concierge hands over every parcel and records who took it and when.
- The building manager updates the resident list by uploading the spreadsheet and confirming the changes.
- Finished parcels and their photos are deleted after 30 days.

**Added from your last answers**
- **Moves (new R6, D8):** if everyone listed in a flat is removed while parcels are waiting, the manager is warned first. Those parcels are then held. Only the concierge sees them, and they can go only to the former residents.
- **Closing (R3, D9):** the concierge can close a parcel as "returned", "entered twice" or "missing". The manager sees every closed parcel with the reason and time.

**Who checked it:** a separate read-only agent (type `Explore`) that saw only the spec. Its findings led to these changes:
- The right flat is emailed after a wrong flat is corrected.
- Parcels can be recorded for flats with nobody on the list.
- A spreadsheet with a bad row is refused as a whole.
- The spec now says how a resident is recognised from one upload to the next.
- The limits on who can collect and on bounced emails are spelled out.
- The questions for the building manager and the hosting contact are more complete.
- It also raised the two points you just decided. I added those answers after its check and reread them myself, but the agent hasn't seen them.

**The 3 assumptions most worth checking**
1. **A6: the spreadsheet has one row per resident, with flat, name and email.** I haven't seen the file. If the layout is different, the upload has to be built differently.
2. **A7: only people on the resident list can collect.** An unlisted partner or child is turned away until the manager adds them. If that is too strict, the concierge needs a way to enter another name.
3. **A8: the same name in the same flat is the same person.** Correcting the spelling of a name therefore looks like one person leaving and another arriving, and they get a new link. If that is a problem, each resident needs a fixed number in the spreadsheet.

**Still to be answered by other people**
- **Before building starts (blocks step 1):** whoever looks after the hosting must confirm the PHP version, the web address, and that it offers a database, sending email and scheduled tasks (Q2).
- **Before the real spreadsheet is uploaded:** the building manager must supply the 84 flat numbers and a sample of the spreadsheet's columns with made-up names (Q3).
- **Before going live:** the building manager, with a data protection adviser, must confirm that residents' details and parcel photos may be stored this way (Q1). Until then, use made-up residents only.

If the email password was real, please make sure it gets changed.

**Do you approve this spec, or would you like changes?** Once you approve, I'll set the status to Approved and give you the one line that starts the build in a new session.

---

**User:**

Approved.

---

**Skill:**

The spec is approved, and its status is now `Approved (2026-12-25)`. Nothing has been built.

To start the build, open a new session in the project folder and paste this line:

`Read specs/parcel-room.md and build it in the order given under "Build order", checking each step before the next. Ask me before departing from the spec.`

**Step 1 is blocked until the hosting question (Q2) is answered.** Ask whoever looks after the hosting:
- Which PHP version does it run?
- Does it offer a database, sending email and scheduled tasks?
- What will the page's web address be?

**Two more answers are needed later, both from the building manager:**
- **Before uploading the real spreadsheet (Q3):** the 84 flat numbers, and a sample of the spreadsheet's columns with made-up names.
- **Before going live (Q1):** confirmation, with a data protection adviser, that residents' details and parcel photos may be stored this way, and what residents must be told. Until then, use made-up residents only.

The project folder is in a temporary location that the system can clear, so copy the spec somewhere permanent if you want to keep it.
