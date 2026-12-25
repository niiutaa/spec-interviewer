**User:**

/spec-interviewer --quick a tool for our volunteers to sign up for shifts at the food bank

---

**Skill:**

Here is how I understand the idea. Please correct anything that's wrong.

You want a tool where food bank volunteers can see upcoming shifts and put themselves down for them, probably on their phones (my guess). A coordinator sets up the shifts and sees who is coming (my guess). It works if shifts are filled without the coordinator having to chase people one by one (my guess).

The project folder is empty, so I'm treating this as a new build. With `--quick` I can ask 3 questions at most. Here are two, and I'm keeping the third because it depends on your answers.

**1. What goes wrong most often with shifts today?**
- **a)** Shifts end up short because people forget, or drop out late. The build centres on reminders, easy cancelling, and an alert to the coordinator when a place opens up.
- **b)** Arranging it all takes too much of the coordinator's time (calls, messages, a spreadsheet). The build centres on volunteers booking and cancelling by themselves, and on quick set-up of repeating shifts.
- **c)** The wrong number of people turn up: too many on some shifts, too few on others. The build centres on a firm limit per shift, a waiting list, and a view of which shifts still need people.

**2. Who should be able to sign up for a shift?**
- **a)** Only volunteers you already know **(Recommended, because you said "our volunteers")**. The coordinator keeps a list of volunteers, and each person gets a personal sign-in link, with no password. Strangers can't see or take shifts.
- **b)** Anyone who has the link. There is one shared page where people type their name and contact details and take a place. There is no list to maintain, but a stranger could book.
- **c)** Anyone can apply, but the coordinator approves them before their first shift. This adds an application form and an approval list to the build.

You can reply with something like "1b, 2a", or answer in your own words. "You decide" is fine too.

---

**User:**

1a, people drop out the evening before and nobody finds out until the morning. 2a, we have about 40 regulars.

---

**Skill:**

Thanks, that settles both. The tool is for your roughly 40 regulars, each with a personal sign-in link. Its main job is to make sure an evening drop-out is known, and if possible covered, that same evening instead of the next morning.

Whatever you answer below, volunteers will get a reminder the day before with a one-tap "I can't come" button.

This is my last question.

**3. It's 8 pm and someone taps "I can't come" for tomorrow morning's shift. What should happen next?**
- **a)** The tool looks for a replacement by itself **(Recommended, because it works even if the coordinator is busy or asleep)**. Every volunteer who isn't already on that shift gets a message straight away, and the first to accept has the place. The coordinator is told about the drop-out, and again when the place is filled. The build needs group messages and a safe "first one wins" step. The drawback is that up to 40 people may get an evening message each time.
- **b)** The coordinator decides. Only the coordinator is alerted. They see who is free and choose whom to ask, and the tool sends the request. Volunteers get fewer messages, but nothing happens until the coordinator acts. The build needs a "who is free" list and individual requests instead of group messages.
- **c)** Stand-bys are asked first. Volunteers can put themselves down as a stand-by for a shift, and only they are messaged, in order. The coordinator is alerted if none of them accepts. This messages the fewest people, but it only works if people do sign up as stand-bys. The build needs a stand-by list per shift and a time limit for each reply.

Reply with a letter or in your own words, or say "you decide". After that I'll write the spec for you to review. Anything still undecided will be listed there as an open question, along with what the tool does until you answer it.

---

**User:**

a

---

**Skill:**

The spec is written and ready for you to review. Nothing has been built.

**Spec:** `specs/volunteer-shifts.md` (about 2,250 words, status Draft)

**Summary**
- Your 40 or so regulars each get a personal link, and use it to take or give up places on shifts from their phones.
- The day before a shift, everyone on it gets a reminder with a link to an "I can't come" button.
- When someone drops out, the coordinator is alerted within 2 minutes.
- If the shift starts within 48 hours, the tool also asks every volunteer who is free, and the first to accept has the place.
- If places are still unfilled after 2 hours, the coordinator is told, so they can phone round.

**Three assumptions most worth checking**
1. **No reply to the reminder means the person is coming (A3).** If people often fail to turn up without telling anyone, everyone should have to confirm, and silence should alert the coordinator.
2. **Volunteers get no requests between 22:00 and 07:00 (A6).** You chose requests going out straight away, and this limits that. If someone drops out at 23:00, the coordinator is alerted at once, but volunteers are asked at 07:00. For an 08:00 shift, that leaves an hour. If that's too late, requests can go out at any hour.
3. **The group is only messaged when the shift starts within 48 hours (A5).** For earlier drop-outs, the place reopens in the list and the coordinator is told. If you want everyone asked every time, volunteers will get more messages.

**Open questions**

These two are best answered before step 2 of the build, because they are costly to change later:
- **Q2:** Do some jobs need training or clearance, such as driving? Until you answer, any volunteer can take any place.
- **Q4:** Do regulars come to the same shift every week? Until you answer, they sign up for each shift separately.

These two block step 7, when real volunteers start using it:
- **Q1:** Should messages go by text or by email? Texts cost money, with up to about 40 sent per late drop-out. Email is free but may not be read the same evening. Also, who holds and pays for the message and hosting accounts?
- **Q3:** What must volunteers agree to, how long may you keep their details, and are any of them under 18? The person responsible for data protection and safeguarding at the food bank should answer this. No real volunteer details go in until then.

**How the spec was checked**

A separate read-only agent (Claude Code's `Explore` type) read only the spec, with none of our conversation. These changes came out of it:
- **Second drop-out:** in my draft, a second person dropping out of the same shift might have triggered no message. Now, if it's more than 2 hours after the last request, everyone is asked again.
- **Night-time drop-outs:** the coordinator's alert now says that nobody has been asked yet, and failed requests are not retried overnight.
- **Places filled by phone:** the coordinator can now put someone on a shift, so the list stays correct.
- **"Unfilled" alerts:** these now count only places people gave up, not places nobody ever took.
- **Smaller fixes:** hosting is now part of Q1, step 7 includes building whatever the answer to Q3 requires, and the local time zone is set at installation.

Do you approve the spec, or would you like changes? You can answer any of the open questions in the same reply, for example "Q2 no, Q4 yes, the rest is fine". If anything changes, I'll show you what changed and ask again before marking it approved.
