**User:**

/spec-interviewer a chore tracker for my shared flat

---

**Skill:**

Here is how I understand your idea. Correct anything that's wrong while you answer.

> A chore tracker for the people in your flat, so everyone can see which chores need doing and mark them done. It's for one flat, yours, not a product for lots of flats (my guess). It works if chores get done without anyone having to chase the others (my guess).

The project folder is empty, so this starts from scratch.

**One thing to check first:** there are ready-made apps for this. Flatastic, for example, is made for shared flats and, as far as I know, handles chore rotas. If one of those would do, you may not need to build anything. If you want your own, just carry on.

**1. What goes wrong with chores in your flat today?** If several apply, pick the one that causes the most trouble.
- **a) People forget.** The tracker would be built around reminders sent to the person whose chore is due.
- **b) The same people end up doing most of it.** It would be built around a record of who did what, with a running comparison between flatmates.
- **c) Nobody is sure whose turn it is.** It would be built around a clear rota showing who has what this week, with no reminders or scores.

**2. Where will your flatmates look at it and mark chores done?**
- **a) On their own phones, through one private link (Recommended).** Each person opens a web page and picks their name once. There are no passwords and nothing to install from an app store. The catch is that anyone with the link could mark a chore done as someone else.
- **b) On their own phones, each with their own sign-in.** You would invite each flatmate, and only they could mark chores done under their name. This takes more to build, and everyone has to sign up.
- **c) On one shared screen in the flat, such as an old tablet in the kitchen.** You tap a name and then the chore. It's the simplest to build, but it can't remind anyone who is out.

You can reply with something like "1b, 2a", or answer in your own words. "You decide" is fine for either one, and "enough" stops the questions. I'll probably have a few more after this, mainly about how chores get shared out, and then I'll write the spec for you to approve.

---

**User:**

We want our own. 1a. It has to remind people wherever they are, mostly when they're at work. 2c, a tablet on the fridge. We agreed no phones and nobody gives out their email or number for this. There are three of us.

---

**Skill:**

Got it: your own tracker for the three of you, built around reminders, on a tablet on the fridge.

Two of your answers conflict, and most of the build depends on which one wins:

- **Reminders have to reach people wherever they are,** mostly at work.
- **The only device is the fridge tablet:** no phones, and nobody gives out an email or number.

A tablet on the fridge can't reach someone at work. A reminder has to arrive on something they have with them.

**3. Which one wins?**
- **a) Reaching people at work wins, so phones are allowed for reminders only (Recommended).** Each person turns on notifications once by scanning a code on the tablet. Nobody gives an email or number to anyone, and chores are still marked done only on the tablet. This needs a small online service to send the reminders, and the tablet has to be on wifi. I recommend it because it does the main job you described and still keeps contact details private. It does change what you agreed about phones, so check with the other two first.
- **b) The no-phones agreement wins, so reminders appear only on the tablet.** It would show what's due and overdue in large type, and could play a sound at times when people are usually home. Everything could run on the tablet itself, with no online service. Nobody is reminded at work; they see it before they leave or when they get back.
- **c) Keep both, using work computers.** Reminders would pop up in each person's browser at work, with no phone, email or number involved. It needs the same online service as (a). It only works if all three of you work at a computer, your employers allow browser notifications, and the browser is running. Anyone away from their desk would miss it.

Reply with a letter or in your own words. If "no phones" meant something narrower, such as no chore app on phones or no sharing of numbers, tell me, because (a) may already fit.

After this I still need to ask how chores get shared out between the three of you.

---

**User:**

b, the agreement wins, tablet only. One of us works in a kitchen and has no computer.

---

**Skill:**

Settled: tablet only, with no phones, emails or numbers. That means nobody is reminded while they're at work. The tablet's job is now to catch each of you before you leave and when you get back.

**4. How do chores get shared out between the three of you?**
- **a) They take turns automatically (Recommended).** Each chore passes to the next person when its turn is up, so the tablet always shows a name next to it, like "Bins: Sam, today". You set the order once.
- **b) Each chore always belongs to the same person.** The tablet still shows names, but there is no rotation to build. Someone changes the name by hand if you want to swap.
- **c) Nobody owns a chore.** The tablet shows what's due, and whoever does it taps their name. Reminders would be aimed at all three of you, which makes them easier to ignore.

**5. How should the tablet get your attention?**
- **a) By sight only (Recommended).** The screen stays on, with what's due in large type and overdue chores in a strong colour. It never makes a noise, so it can't wake anyone who works late or sleeps in. It only works if people look at the fridge.
- **b) By sight and sound.** It also chimes at times you choose while something is due. This adds chime times and quiet hours to set up, and everyone at home hears it, whoever's chore it is.

**6. Which tablet will it be?**
- **a) An Android or Amazon Fire tablet.** The tracker could be a file kept on the tablet itself, with nothing online.
- **b) An iPad.** The tracker would need to be put at a web address, opened from there and saved to the home screen. Your chore data would still stay on the iPad.
- **c) You don't have one yet.** I'd write the spec to work on both kinds, which means more to build and test.

If you have one already, tell me roughly how old it is or which model, since very old tablets can't run newer web pages.

You can reply with something like "4a, 5a, 6b". After this I expect one short round at most, mainly about what happens when someone misses their chore.

---

**User:**

4a, turns for everything. 5a. 6b, an iPad from about 2020.

---

**Skill:**

Thanks. A 2020 iPad is new enough for this. I have two last questions, both about turns that don't go to plan.

**7. It's Sam's turn for the bins, and Sam doesn't do them. What should the tablet do?**
- **a) It stays Sam's, marked overdue, until it's done (Recommended).** Only then does the turn pass on, so nobody gets out of a chore by waiting. The tablet shows how many days late it is.
- **b) It passes to the next person on the next due date, and Sam's miss is shown.** The rota keeps to its dates and one person can't hold it up. The tablet would keep a count of missed turns per person, so skipping has a visible cost.
- **c) It passes to the next person on the next due date, with nothing recorded.** This is the simplest and least confrontational, but skipping has no consequence.

**8. One of you goes away for two weeks. What happens to their turns?**
- **a) You mark them as away on the tablet, and their turns are skipped until they're back (Recommended).** The other two share the chores meanwhile. This adds an "away" switch for each person.
- **b) Nothing special.** Their name still comes up, and the others sort it out between themselves. There's nothing extra to build, but the tablet will show chores as due for someone who isn't there.

You can reply with something like "7a, 8a". Then I'll write the spec, have it checked by a separate agent that hasn't seen this conversation, and show it to you to approve. Unless your answers or that check turn up something new, I won't have more questions.

---

**User:**

7a, 8a

---

**Skill:**

The spec is ready for you to read and approve. Nothing has been built.

**Spec:** `specs/flat-chore-tracker.md`

**Summary**
- An iPad on the fridge always shows what's due, what's overdue and whose turn it is, readable from 2 metres. It makes no sound.
- One tap marks a chore done and passes it to the next person. "Undo" is there for 30 seconds.
- A missed chore stays with its person and shows how many days late it is.
- Anyone can be marked as away, and their turns go to whoever is home.
- Your names and chores stay on the iPad. There are no phones, emails, numbers or sign-ins, and it works without wifi once set up.

**Three things I assumed that are worth checking**
1. **Going away also hands over chores that are already late (A4).** They pass to the next person at home and count as due that day. This is where your answers 7a and 8a meet, and you haven't decided it. The catch is that someone could pass on a late chore by tapping "away". If you'd rather not allow that, late chores will wait until the person is back.
2. **The tablet doesn't ask who did the chore (A2).** I had described tapping your name first, but the turn already shows a name, so I dropped that step. If you do someone a favour, the turn simply moves on and you get no credit. If you want credit, we'd add a name choice and a rule for favours.
3. **Each chore repeats in one of two ways (A3).** Bins keep to fixed dates, while something like cleaning counts from the day it was last done. If you only need one way, setting up a chore gets simpler.

**How it was checked**

A separate read-only agent (type: Explore) read only the spec, without seeing our conversation. These things changed as a result:
- Bins keep their collection day even when a turn passes on because someone is away.
- Changing the date of a fixed-date chore moves all its later dates too.
- If you change whose turn it is, the order continues from the new person.
- If more than 6 chores are due, the screen shows how many more each person has.
- "The latest at the top" was unclear, so it now says the longest overdue comes first.
- The web address must be final before you enter real chores, because a new address would start empty.
- The spec now says openly that the point in item 1 is undecided.

**One thing you'll need to do:** before the last build step, one of you has to create a free web hosting account for the page.

Do you approve the spec, or would you like changes? Once you approve, I'll mark it approved and give you the line to start the build in a new session.
