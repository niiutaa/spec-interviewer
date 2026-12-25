# Flat chore tracker

Status: Draft
Date: 2026-12-25

## Summary
A chore tracker for one flat of three people, shown on an iPad on the fridge. Chores get forgotten today. The iPad always shows what is due and whose turn it is, so each person sees it before leaving and after coming home.

## Success
- Standing 2 metres away (A1), each person can tell what is due and whether it is theirs, without touching the iPad.
- After a month, all three say they chase each other about chores less than before.

## Scope
**First version**
- An always-visible screen of due, overdue and coming chores, each with a name
- Marking a chore done, which passes the turn on
- Marking a person as away
- Adding, changing and deleting chores; entering and changing the three names

**Out of scope**
- Reminders that reach people outside the flat, and any use of phones, email or phone numbers
- Sounds
- More or fewer than three people. If someone moves out, change the name to the new flatmate's.
- Ideas: history of who did what, scores, backup, dimming the screen at night

## Main flows
### F1. Set up
1. Someone opens the tracker's web address on the iPad and saves it to the home screen.
2. They open it from there and enter the three names in turn order.
3. They add the chores.

### F2. Do a chore
1. A person sees their name next to a due chore.
2. They do it and tap it as done.
3. The chore moves to the coming list with the next person's name and date.

### F3. Go away
1. A person marks themselves as away.
2. Their turns go to the others as they fall due.
3. Back home, they switch it off.

## Requirements
### R1. The screen always shows what needs doing and who should do it
- [ ] Every chore due today or overdue shows its name and one person's name, readable from 2 metres (A1).
- [ ] When a chore is not done by midnight at the end of its due date, it is overdue: it shows a strong colour used for nothing else, and the number of days late in words.
- [ ] Overdue chores come first, the longest overdue at the top. Up to 6 due and overdue chores fit without scrolling (A1); if there are more, the screen says how many more each person has.
- [ ] Chores not yet due are listed separately, less prominently, with name and date, soonest first.
- [ ] At midnight the screen updates by itself.
- [ ] The tracker never makes a sound.

### R2. Marking a chore done passes the turn on
- [ ] When anyone taps a chore as done, it goes to the next person in the turn order, whoever actually did it. The tablet does not ask who (A2).
- [ ] A chore that is not yet due can also be marked done.
- [ ] For 30 seconds after the tap, "Undo" puts back the previous person and due date.

### R3. A missed chore stays with the same person
- [ ] When a chore is overdue, it keeps the same person until it is marked done or that person is marked as away (R5).
- [ ] When its next date passes while it is still overdue, it remains one entry and is not added a second time.

### R4. Each chore repeats in one of two ways (A3)
- [ ] A **fixed-date** chore, such as bins, repeats every set number of days from its first date. When marked done, its next due date is the first date in that pattern later than both today and its current due date. Being passed on because of an absence (R5) does not move the pattern.
- [ ] When someone changes the next due date of a fixed-date chore, the pattern continues from the new date.
- [ ] A **count-from-done** chore, such as cleaning, is next due a set number of days after the day it was marked done.

### R5. Turns are skipped while someone is away
- [ ] When a chore is due or overdue and its person is away, it passes to the next person in the order who is home, and counts as due that day, not late (A4).
- [ ] A chore not yet due keeps the away person's name, marked "away", until its due date (A4).
- [ ] When a person returns, chores that passed to someone else stay there.
- [ ] While all three are away, nothing passes on or counts as late. The first to return gets everything that is due, as due that day.
- [ ] The screen shows who is away.

### R6. Chores and names can be changed on the iPad
- [ ] Anyone can add a chore with a name, a repeat type and number of days, a first due date and the person who starts.
- [ ] Anyone can change all of these later, including whose turn it is and the next due date. After a change of person, the order continues from the new person.
- [ ] Deleting a chore asks for confirmation.
- [ ] Changing a person's name keeps their place in the order and their chores.

### R7. It runs on the iPad alone
- [ ] After the first opening from the home screen, everything works with wifi off.
- [ ] After closing the tracker, restarting the iPad or installing a new version of the tracker, all names, chores, turns and dates are unchanged.
- [ ] Opening the web address on another device shows an empty tracker, never the flat's data.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| People | Three first names, order, away or not | On the iPad only | Until changed |
| Chores | Name, repeat type and days, fixed-date pattern, due date, whose turn | On the iPad only | Until deleted |

External services: a web host serves the tracker's files (A5). If it is unavailable, the installed tracker keeps working.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| The iPad was off for some days | On opening, it shows the correct state for today |
| Saving fails | A visible message says the change was not saved |
| The iPad is reset or the home screen icon is deleted | The data is lost and must be entered again (A6) |

## Constraints
- A web page saved to the home screen of an iPad from about 2020, updated to the newest iPadOS it supports. It works upright and sideways.
- The flat keeps the iPad plugged in and sets Auto-Lock to "Never", so the screen stays on. The builder gives them these steps.
- The iPad keeps a saved home screen page's data apart from Safari's, so names and chores must be entered after saving it there. The tracker says this if opened in Safari.
- No accounts or passwords in the tracker, and no names in its code or files.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: a chore tracker for a shared flat | |
| D2 | Build their own rather than use a ready-made app | |
| D3 | Built around reminding, for three people | People forget their chores |
| D4 | One tablet on the fridge: no phones, emails or numbers. This wins over reaching people at work. | The flat agreed it; one person works in a kitchen and has no computer |
| D5 | Every chore rotates automatically | |
| D6 | Attention by sight only, no sound | |
| D7 | The tablet is an iPad from about 2020; the tracker sits at a web address and the data stays on the iPad | |
| D8 | A missed chore stays with its person, marked overdue with the days late, until done. What happens if that person goes away is not decided: see A4. | |
| D9 | People can be marked as away and their turns are skipped | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Readable from 2 metres, with 6 due chores visible at once | Fits a kitchen and an iPad screen | Text size and layout change |
| A2 | One tap marks a chore done, without choosing who did it; a favour does not change the order | The turn already shows a name, and nobody asked for a record | Add a name choice and a rule for favours |
| A3 | Each chore is either fixed-date or count-from-done | Bins follow a collection day; cleaning done late should not be due again the next day | With one type only, set-up is simpler |
| A4 | Going away also hands over overdue chores, and turns pass on only when due | Otherwise a chore waits weeks for someone absent; a short trip should not lose later turns | Overdue chores wait for the person's return, or all turns pass at once |
| A5 | A free web host, on an account one of the three creates before step 5; the address then never changes | The page holds no personal data; the iPad ties the data to the address, so a new address starts empty | Choose another host before entering real chores |
| A6 | No backup | Entering three names and a list of chores again takes minutes | Add a way to save and restore |

## Build order
1. Names and chores: add, change, delete, and keep them after closing (R6, R7). Check: restart the browser and everything is still there.
2. Due dates and turns, with both repeat types, done and undo (R2, R3, R4). Check: with a changed test date, mark one chore of each type done early, on time and late, and compare person and date with R4.
3. The main screen (R1). Check: with 7 chores due, read it from 2 metres on the iPad, and leave it on past midnight.
4. Away (R5). Check: mark one, two and all three people away with chores overdue, due and coming.
5. Final web address, home screen and offline use (R7). Check: on the iPad, switch wifi off, restart it, and use every function.
