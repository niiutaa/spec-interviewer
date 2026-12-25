**User:**

/spec-interviewer an app for my running club

---

**Skill:**

Here is my understanding so far. Please correct anything that is wrong.

**The idea:** an app for the members of your running club and the people who organise it (my guess). It would replace club business now scattered across group chats and spreadsheets, or done from memory (my guess). It works if members open it every week without being chased (my guess).

The project folder is empty, so I'm treating this as a new build.

"An app for a running club" could be several different apps, and building them all at once would be too much for a first version. I suggest starting with one job and doing it well. The others can follow later.

**1. Which job should the first version do?**

- **a) Organise the runs (Recommended).** Organisers post a run with its time, meeting point, distance and pace, and members say whether they're coming. I'd build a list of upcoming runs, sign-ups and a "who's coming" view. I recommend it because it gives members a reason to open the app every week, and the other jobs can build on its member list.
- **b) Track running.** Members log their runs, and the club sees totals, rankings or challenges. I'd build run entry or a link to a service such as Strava, plus statistics and leaderboards. There would be no event planning.
- **c) Manage membership.** This covers who is a member, who has paid and when they renew. I'd build member records, fee status and reminders, used mostly by the committee and much less by ordinary members.
- **d) Keep members in touch.** This covers news, photos and discussion. I'd build a feed with posts and comments, plus tools to remove unwanted content.

You can also describe it in your own words. If one particular annoyance made you want this app, tell me about that.

**Worth checking:** Spond and Strava's club feature already handle group events and sign-ups. If one of them does what you need, you may not have to build anything. If you want your own app, we'll carry on.

My next questions depend on your answer, so I'm only asking this one for now.

---

**User:**

a. Every week someone posts the run in WhatsApp and it gets buried, then people turn up at the wrong place. We're keeping WhatsApp for chat though. We do want our own. We're about 60 people, and I'm not technical.

---

**Skill:**

That helps. The first version will show about 60 members where and when the next run is, and who's coming. WhatsApp stays for chat. It works if nobody goes to the wrong place because a message got buried.

I have three questions this time. Rough answers are fine, and you can say "you decide" to any of them.

**2. Who should be able to post a run, and change it later?**

- **a) A few named organisers (Recommended).** Only they can add, change or cancel runs. I'd build two kinds of user, organisers and members, and a way to make someone an organiser. With fewer people making changes, the details are more likely to be right.
- **b) Any member.** Anyone can post a run, then change or cancel their own. There would be no organiser role for posting, but the list could fill up with duplicate or informal runs.
- **c) Any member, with an organiser's approval.** A run stays hidden until an organiser accepts it. I'd build organisers plus an approval step, so a run could be held up if nobody checks.

**3. How should people get into the app?**

- **a) They ask to join and an organiser approves them (Recommended).** Each member signs in as themselves, and organisers can remove someone who leaves. I'd build personal sign-in and a member list. Meeting points and names stay within the club, but each member has a short setup the first time.
- **b) Anyone with the club link gets in.** They open the link from WhatsApp and type their name. There's almost no setup, but anyone the link is forwarded to can see where people meet and who's going, and you can't remove one person.
- **c) Runs are public, names are private.** Anyone can see the runs, which helps attract new people. Only approved members can sign up or see who's coming. I'd build a public page as well as everything in (a).

**4. Think of a typical club run. Does everyone do the same thing?**

- **a) Yes, one group.** Each run has one meeting point, start time, distance and pace, and a single list of who's coming.
- **b) We split up, but meet at the same place and time.** Each run has several groups, such as 5 km easy and 10 km faster. Members choose one when they sign up, and each group has its own list.
- **c) Groups meet at different places or times.** Each group has its own meeting point and start time, and the app has to make very clear which one a member has chosen.

---

**User:**

2a, there are four of us. 3a, adults only. 4a, we split by pace once we're there. It's Thursdays at 7pm, plus an odd extra run some Sundays.

---

**Skill:**

Got it: four organisers, adults only, and one shared list per run, with the pace split left to you on the night. I have two more questions.

**5. It's 5pm on Thursday and an organiser has to move the 7pm meeting point. How should the people who said they're coming find out?**

In every option, the app shows the new place clearly marked as changed. It also writes a WhatsApp message with a link to the run, which the organiser sends to your group.

- **a) The app also emails everyone who's coming (Recommended).** I'd build automatic emails for changed and cancelled runs. This still works if the organiser forgets to post in WhatsApp, and members have nothing extra to set up. Some people may not check their email before 7pm, though.
- **b) The app also sends a phone notification.** This is the most noticeable option. I'd build notifications and a setup step where each member turns them on. On an iPhone, they'd also have to add the app to their home screen first. Anyone who skips the setup gets no alert.
- **c) WhatsApp is enough.** I'd build no automatic alerts. This is the simplest option, but it relies on the organiser posting the message and people seeing it.

**6. Where do your Thursday runs start?**

- **a) Almost always the same place.** The app adds every Thursday at 7pm by itself, with the usual meeting point already filled in. Organisers only step in when something is different.
- **b) One of a few regular places.** The app adds each Thursday, and an organiser picks from your saved places. Until then it says "Meeting point not confirmed yet", so nobody has to guess.
- **c) Somewhere new most weeks.** The app adds each Thursday with the same "not confirmed yet" label. An organiser then enters the place and marks it on a map each time.

Sunday runs would be added by hand whenever you have one.

---

**User:**

5a. 6b, we have three usual places.

---

**Skill:**

The spec for your running club app is ready for you to read: `specs/running-club.md`

**Summary**
- It's a private app for your 60 or so members, showing the next run's time and meeting point first.
- Thursdays at 7pm appear by themselves. They say "Meeting point not confirmed yet" until one of the four organisers picks a place.
- Members say whether they're coming, and can see who else is.
- If a run moves or is cancelled, everyone coming is emailed, and the app writes a WhatsApp message for the organiser to send.
- New people ask to join, and an organiser approves them.

**Three things I assumed, so please check them**
1. **It's a website you open from a link, not an app from the App Store or Google Play (A9).** If you want it in the stores, that adds two store versions, store accounts and fees.
2. **All members can see who's coming, but only organisers see email addresses and the full member list (A4).** If that's too open, only organisers would see who's coming.
3. **About 10 a month in your currency is an acceptable running cost (A10).** A lower limit would narrow which hosting and email services can be used.

**Left out for now:** nothing reminds organisers if a Thursday still has no place, and the regular day and time can't be changed inside the app. You can still change any single run. Tell me if you want either in the first version.

**Two open questions**

The app can be built and tested with invented people before these are answered. Both block step 7, which is putting it online for real members.
- **Privacy:** what do the rules in your country require for members' names, emails and attendance? Your committee should answer this with a data protection adviser.
- **Accounts:** who will own and pay for the hosting, web address and email accounts? That's for the four of you to decide.

**How it was checked**

A separate read-only agent (the "Explore" type) read only the spec, without seeing our conversation. These are the main changes I made as a result:
- Tonight's run stays at the top until the end of the day, even if it has started or been cancelled, so nobody mistakes next week's details for tonight's.
- Confirming a place for the first time no longer marks the run "Changed", so that label always means a real change.
- Moving a saved place sends each person one email, however many runs it affects. Fixing a typo in its name or directions sends none.
- Removing a member also deletes their name from past runs.
- The spec now also says what happens when a join request is declined or a sign-in code can't be sent, and that organisers set a meeting point by placing a pin on a map.

Do you approve the spec, or would you like anything changed?
