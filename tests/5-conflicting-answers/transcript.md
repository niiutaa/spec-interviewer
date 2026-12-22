# Test 5: transcript

**User:**

/spec-interviewer a chore tracker for my shared flat

---

**Skill:**

A chore tracker for the people in your shared flat, so everyone can see what needs doing and who is doing it. The problem is probably that chores get forgotten, or that the same people end up doing them (my guess). It works if chores get done without anyone having to chase the others (my guess). I'm also assuming it's only for your flat, not a product for other flats (my guess). Correct anything that's wrong.

The project folder is empty, so I'm treating this as a new build. Two questions to start:

**1. What goes wrong with chores in your flat today?** Pick the one that bothers you most.
- a) **Chores get forgotten.** I'd build it around due dates and reminders.
- b) **The work is split unfairly.** I'd build it around a record of who did how much, and use that to balance the work.
- c) **Nobody knows whose job it is.** I'd build it around a clear "whose turn is it" list, with no scores or totals.

**2. Where would your flatmates use it?**
- a) **On their own phones, through a shared web link (Recommended).** Everyone sees the same live list and nobody installs anything. It needs a small online service to store the list, and a way to tell who is who.
- b) **On one shared screen in the flat, such as a tablet in the kitchen.** You tap your name to tick something off. This is simpler to build, but nobody can check it or be reminded when they're out.
- c) **In a group chat you already use, such as WhatsApp or Telegram.** A bot posts chores and people reply to it. There's no separate app to open, but it depends on what that chat service allows. If you pick this, tell me which chat.

You can reply with something like "1a, 2a", or answer in your own words. Say "you decide" for either one, or "enough" when you want me to stop asking and write the spec.

---

**User:**

1a. It has to remind people wherever they are, mostly when they're at work. 2b, a tablet on the fridge. We agreed no phones and nobody gives out their email or number for this. There are three of us.

---

**Skill:**

Thanks. That settles it as a tracker for three people, built around due dates and reminders, on a tablet on the fridge.

Two of your answers pull against each other, so I need to settle that before asking anything else:

- **You said:** it has to remind people wherever they are, mostly when they're at work.
- **You also said:** it lives on a fridge tablet, with no phones, and nobody gives out an email or number.

A tablet on the fridge can only remind someone who is in the flat. Reaching people at work means something has to pop up on a device they have with them.

**3. Which should win?**
- a) **Keep both, using work computers (Recommended if all three of you use one at work).** The tablet stays the main screen. Each person also opens a private link once in their work computer's browser and allows notifications. No phones, emails or numbers are involved. I'd build the tablet screen, a small online service and browser reminders. Reminders only arrive while that computer is on, usually with the browser running, and some employers block them.
- b) **The no-phones agreement wins.** Reminders appear only on the tablet, for example as a large "due today" list that people see before they leave and when they get home. This is the simplest build, but nobody is reminded at work.
- c) **Reminders at work win.** Each person opens a private link on their own phone and gets notifications there. Still no emails or numbers, but it changes what you agreed about phones, so all three of you would need to be happy with it. I'd build the tablet screen, a small online service and phone reminders.

Reply with a letter or in your own words. If one of you doesn't have a computer at work, tell me, because (a) wouldn't reach that person.

---

**User:**

b, the agreement wins, tablet only. One of us works in a kitchen and has no computer.

---

**Skill:**

Settled: the tablet on the fridge is the only screen, and reminders show there, for people to see before they leave and when they get home. Nobody is reminded at work, and the app never asks for a phone, email or number. With only one screen, it also doesn't need an online service or logins.

Next question:

**4. When a chore comes up, such as taking the bins out, how is it decided which of you three does it?**
- a) **You take turns (Recommended).** Each chore has an order of names and moves to the next person once it's done. The reminder always names one person. I'd build a rotation for each chore, plus a way to swap a turn when someone is away.
- b) **Each chore always belongs to the same person.** The reminder still names one person, but there's no rotation to build. You'd change the owner by hand if you wanted to.
- c) **Whoever gets to it first.** The reminder shows the chore as due without a name, and whoever does it taps their name. This is the least to set up, but a reminder aimed at nobody is easier to ignore.

If some chores work one way and some another, tell me which. "You decide" and "enough" still work too.

---

**User:**

a, turns for everything.

---

**Skill:**

Settled: every chore rotates between the three of you, and you can swap a turn when someone is away.

This is the last question I expect to need before writing the spec:

**5. Say it's Sam's turn to take the bins out on Tuesday, and by Thursday it still isn't done. What should the tablet do?**
- a) **Keep it as Sam's turn until it's done (Recommended).** It moves to the top, marked "2 days late" with Sam's name. If someone else does it, they tap their own name and it's still Sam's turn next time. Forgetting never gets anyone out of a chore. I'd build the overdue display and a "someone else did it" choice that keeps Sam's turn.
- b) **Open it up to anyone once it's late.** Sam's name comes off, whoever does it taps their name, and the rotation carries on to the person after Sam. The chore may get done sooner, but Sam has skipped a turn. I'd build a switch from "Sam's turn" to "anyone", and no turn is owed.
- c) **Skip it and wait for the next date.** The missed one disappears and the next person is up on the next date. This is the simplest build and there's no nagging, but a forgotten chore stays undone until then.

Reply with a letter or in your own words. "You decide" gets you (a), noted in the spec as my assumption rather than your decision.

---

**User:**

a

---

**Skill:**

The spec is written and ready for you to check. Nothing has been built.

**Spec:** `specs/flat-chores.md`

**Summary**
- One screen on the fridge tablet shows late chores, chores due today and those coming up in the next 7 days, each with a name on it.
- Every chore rotates between the three of you. You tap the chore, then your name, when it's done.
- A late chore stays with that person until it's done. If someone else does it, the turn is still owed.
- You can swap turns, undo a mistaken tap, and change chores or names on the tablet.
- It has no logins, emails or phone numbers, and sends no reminders away from the tablet.

**How it was checked**

A separate read-only Explore agent, which saw only the spec and none of our conversation, looked for contradictions and gaps. It found five, and I changed the spec for each:
- **Swapping:** a chore can't be swapped once it's late, so swapping is no way out of a forgotten one.
- **Changing a due date:** this moves the whole schedule, not just one date.
- **Crowded screen:** up to 8 late or due chores must fit without scrolling. Upcoming chores are cut first.
- **Fixing a wrong tap in settings:** this cancels any swap on that chore, so the spec now says to enter it again.
- **Where the app lives:** it's a web page at one permanent address, on a free web host. The host never stores your names or chores.

**Three assumptions most worth checking**
1. **The tablet is a fairly current iPad or Android, plugged in near the fridge with its screen always on (A1).** If it's old, it may need a different build. If there's no socket, the screen will sleep and people must wake it to see reminders.
2. **Everything is stored only on the tablet, with no backup (A2).** If you want your chores to survive a broken or wiped tablet, a backup has to be added.
3. **Due dates stay on a fixed schedule (A3).** Tuesday bins done on Thursday are due again the next Tuesday. If you'd rather count from the day a chore was last done, the date rules change.

There are no open questions. Before the last build step, one of you will need to provide an account with the web host.

**Do you approve this spec, or would you like changes?** Once you approve, I'll mark it approved and give you the line that starts the build in a new session.
