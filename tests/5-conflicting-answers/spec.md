# Flat chores

Status: Draft
Date: 2026-12-22

## Summary
A chore screen on a tablet on the fridge, for three people sharing a flat. Chores get forgotten today. The tablet shows which chores are due, whose turn each one is, and which are late, so people see it before they leave and when they get home.

## Success
- Anyone at the fridge sees what is due, what is late and whose turn it is, without touching the tablet.
- A forgotten chore stays visible, with a name on it, until someone does it.
- After a chore is done, the right person is next without anyone working it out.

## Scope
**First version**
- One screen showing late, due and upcoming chores
- Repeating chores that rotate between the three people
- Marking a chore done, including by someone whose turn it wasn't
- Swapping a turn
- Adding, changing and removing chores, and changing people's names

**Out of scope**
- Reminders on phones, computers, email or text message (decided: D3)
- One-off chores and monthly schedules, history or totals, backup, more or fewer than three people (all ideas)

## Main flows
### F1. First set-up
1. Someone opens the app on the tablet and enters three names.
2. They add each chore: its name, first due date, how often it repeats, and the order of turns.
3. The main screen shows the chores.

### F2. Doing a chore
1. A flatmate sees their name on a chore that is due.
2. They do it, tap the chore and tap their own name.
3. The chore moves to its next date, with the next person's name on it.

### F3. Swapping a turn
1. Someone going away opens a chore that is their turn, not yet late, and chooses who to swap with.
2. The chore now shows the other person's name.

## Requirements
### R1. The main screen shows what needs doing and whose turn it is
- [ ] Given chores that are late, due today and due in the next 7 days (A5), when someone looks at the main screen, then they see three groups in that order, late ones longest overdue first.
- [ ] Given any chore on the screen, then its name, the person whose turn it is, and its due day are shown.
- [ ] Given a chore was due on Tuesday and is not done, when it is Thursday, then it is in the late group marked "2 days late", with the same person's name.
- [ ] Given nobody touches the tablet, when midnight passes, then the groups and the days late update by themselves.
- [ ] Given a tablet on the fridge, when someone stands 2 metres away, then they can read the names and chores that are late or due today (A5).
- [ ] Given up to 8 chores are late or due today, then all of them are visible without scrolling. If space runs out, the upcoming group is cut first (A5).

### R2. A done chore moves to the next person
- [ ] Given it is Sam's turn, when someone taps the chore and then "Sam", then the chore leaves the late or due group and the next person in its order has the next turn.
- [ ] Given a chore due every Tuesday, when it is done on Thursday, then it is next due the following Tuesday (A3).
- [ ] Given a chore due every Tuesday, when it is done on the Monday before, then that Tuesday counts as done and it is next due a week later.
- [ ] Given a chore is so late that further due dates have passed, then it still appears once, counted late from the first missed date. When it is done, its next due date is the first scheduled date after the day it was done.

### R3. If someone else does it, the turn is still owed
- [ ] Given it is Sam's turn, when someone taps the chore and then another person's name, then the chore moves to its next due date and it is still Sam's turn.

### R4. A mistaken tap can be undone
- [ ] Given a chore was just marked done, when someone taps "Undo" before another chore is marked done, changed or swapped, then its due date and turn return to what they were (A6).

### R5. A turn can be swapped
- [ ] Given the order Sam, Alex, Kim and Sam's turn, when Sam swaps with Kim, then the next three turns are Kim, Alex, Sam, and the order after that is Sam, Alex, Kim again (A4).
- [ ] Given a swap on one chore, then no other chore changes.
- [ ] Given a chore is already late, then it cannot be swapped (A4).
- [ ] Given Kim has taken Sam's turn by swapping, when somebody else does the chore, then it is still Kim's turn, and the turns after it are unchanged.

### R6. Chores and names can be changed on the tablet
- [ ] Given the settings screen, when someone adds a chore with a name, a first due date, a repeat of every so many days or weeks, and an order of the three people, then it appears on the main screen when it is due within 7 days, with the first person's name.
- [ ] Given an existing chore, when its name is changed, then its due date and turn stay the same.
- [ ] Given an existing chore, when its next due date, repeat, current turn or order is changed, then the main screen follows the new values, and any swap on that chore is cancelled.
- [ ] Given a chore due every Tuesday, when its next due date is changed to a Thursday, then it is due every Thursday from then on (A3).
- [ ] Given someone chooses to remove a chore, when they confirm, then it is gone.
- [ ] Given a flatmate is replaced, when their name is changed, then the new name takes over their turns on every chore.

### R7. Nothing is lost when the tablet restarts
- [ ] Given chores, turns and a swap have been entered, when the tablet is switched off and on and the app is reopened, then all of them are as they were.
- [ ] Given the app has been opened once, when the tablet has no internet, then everything in R1 to R6 still works.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| People | Three first names or nicknames | On the tablet only | Until changed |
| Chores | Name, schedule, order, next due date, current turn, any swap | On the tablet only | Until removed |

External services: a web host serves the page and holds no chores or names (A8). If it is down, the installed app keeps working. The app never asks for an email address or phone number.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| Nothing is late or due today | The screen says so and shows what is coming up |
| Someone taps the wrong name and it can no longer be undone | They correct the due date and turn in settings, and enter any swap on that chore again |

## Constraints
- The tablet stays plugged in, with its own settings keeping the screen on (A1). The set-up instructions must say how.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a chore tracker for a shared flat | |
| D2 | Built around due dates and reminders, for three people | Chores get forgotten |
| D3 | Only on a tablet on the fridge. Nobody is reminded while away from it | The flat agreed on no phones and no sharing of emails or numbers; one person has no computer at work. This won over reminders at work |
| D4 | Every chore goes by turns, and a turn can be swapped | |
| D5 | A late chore stays that person's turn until it is done. If someone else does it, the turn is still owed | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | The tablet is an iPad or Android tablet with a current browser, near a socket, with its screen always on. The app is a web page added to its home screen | Works on either kind without an app store; a dark screen reminds nobody | An old tablet may need a different build. Without a socket the screen sleeps, and people must wake it to see reminders |
| A2 | Everything is stored only on the tablet, with no backup | One screen needs no online service | A backup or an online store has to be added |
| A3 | Due dates follow a fixed schedule, however late the last one was done. Changing the next date moves the whole schedule | Things like bin day don't move | Dates would count from the day the chore was last done, or a changed date would apply once only |
| A4 | A swap trades the two people's next turns on that one chore, and only before it is late | Nobody does extra, and swapping is no way out of a forgotten chore | A swap would become a favour with no turn back, cover all chores while someone is away, or be allowed on late chores |
| A5 | Upcoming means the next 7 days, text is readable from 2 metres, and at most 8 chores are late or due at once | A week covers most flat routines; the kitchen is seen in passing | The number of days, text size or layout changes |
| A6 | Anyone can mark, swap or change anything, with no PIN. Only the latest "done" can be undone | Three people who trust each other | PINs per person, or a history to undo from |
| A7 | Reminders are silent: large text and a distinct colour for late chores | A kitchen tablet making noise could annoy people | Add a sound at a chosen time |
| A8 | The page sits at one permanent address on a free web host, in an account one of you owns. The host stores none of your data | A page must come from a web address to be installed and work offline | Moving to another address later means entering everything again |

## Build order
1. Names and chores can be entered, changed and removed, and survive a restart (R6, R7). Check: enter three names and two chores, restart the tablet, and see them again.
2. Main screen with late, due and upcoming groups (R1). Check: add chores dated two days ago, today and in three days, and read them from 2 metres; leave it open past midnight and see the groups change.
3. Marking done, turns and undo (R2, R3, R4). Check: go through each example in R2 to R4 with a weekly chore.
4. Swapping (R5). Check: swap Sam with Kim and mark four turns done; the names shown are Kim, Alex, Sam, Sam.
5. Permanent address, offline use and set-up on the real tablet (R7, A1, A8). Ask which flatmate's account to use before creating anything. Check: turn off the internet, repeat steps 1 to 4, and leave the tablet for an hour to see that the screen stays on.
