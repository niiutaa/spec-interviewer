# Running club app

Status: Draft
Date: 2026-12-22

## Summary
A private web app for one running club of about 60 people. Each run has one page with its current time and meeting place, and members say whether they are coming. Today runs are posted in WhatsApp, the post gets buried, and people turn up at the wrong place. WhatsApp stays for chat.

## Success
- A member who opens the link in any run message sees that run's current time and place, even if the message is old.
- An organiser can set the place for a Thursday run and have the WhatsApp message ready in under 1 minute on a phone.
- After 4 weeks, every run has its place in the app, and at least 40 members have joined (A1).

## Scope
**First version**
- Weekly Thursday runs created automatically, and extra runs added by hand
- A page per run, with replies and a list of who is coming
- Ready-made WhatsApp messages
- Joining by invite link, and organiser and member roles

**Out of scope**
- Chat (stays in WhatsApp)
- Emails or phone notifications about runs
- Posting to WhatsApp automatically: a person always presses send
- Members under 18
- Tracking distances or times, Strava, membership fees (ideas)
- App store versions, other clubs, public pages (ideas)

## Main flows
### F1. Announce a Thursday run
1. An organiser opens the coming Thursday run, which says "Place to be confirmed".
2. They enter the meeting place and save.
3. They tap "Share in WhatsApp". WhatsApp opens with the message filled in; they choose the club group and send.

### F2. Reply to a run
1. A member taps the link in WhatsApp and sees the run page.
2. They tap "Coming" or "Not coming", and their name appears in the matching list.

### F3. Change or cancel a run
1. An organiser changes the time or place, or cancels the run.
2. The page updates, and the app offers a ready-made message about the change to share as in F1.

### F4. Join
1. An organiser copies the invite link and shares it.
2. The person opens it, enters their name and email, confirms they are 18 or over, and types in the code emailed to them.
3. They are a member and see the upcoming runs.

## Requirements
### R1. Only members can see anything about the club
- [ ] Given someone not signed in, when they open a run link, then they see only a sign-in page, and return to that run after signing in.
- [ ] Given a run link pasted in WhatsApp, when WhatsApp shows a preview, then the preview contains no place, time or names.

### R2. People join by invite link and sign in with an emailed code
- [ ] Given a valid invite link, when a person completes F4, then they are a member without further approval (A2).
- [ ] Given a person joining, when they do not confirm they are 18 or over, then they cannot join.
- [ ] Given an email address that is not a member's, when someone tries to sign in without an invite link, then they do not get in.
- [ ] Given a member signed in on a phone, when they return within 90 days of their last visit, then they are still signed in (A3).
- [ ] Given an organiser replaces the invite link, when someone uses the old one, then they cannot join, and existing members are unaffected.

### R3. Organisers manage people
- [ ] Given an organiser, when they make a member an organiser or reverse it, then that person's permissions change on their next action.
- [ ] Given an organiser removes a member, then that person loses access at once, their name, email and all replies are deleted, and the app offers to replace the invite link.
- [ ] Given only one organiser remains, when they try to step down, leave or be removed, then the app refuses and says why.

### R4. Thursday runs appear automatically
- [ ] Given the weekly schedule of Thursday 7pm, when a member opens the app, then the next 4 Thursdays are listed (A4), each marked "Place to be confirmed" until an organiser sets it.
- [ ] Given an organiser cancels one Thursday, then it is shown as cancelled, is not created again, and other weeks are unaffected.
- [ ] Given an organiser changes the weekly day or time, then future weekly runs that nobody has edited, shared or replied to move to it. The others stay as they are, are listed to the organiser, and get no second run that week.

### R5. Organisers add and edit runs
- [ ] Given an organiser, when they add a run with a date, time and optional place, then it appears in the list in date order.
- [ ] Given any upcoming run, when an organiser edits it, then they can change date, time, place, map link and a note for distance or pace.
- [ ] Given an ordinary member, when they view a run, then they have no way to add, edit or cancel one, including by calling the server directly.

### R6. The run page shows what is true now
- [ ] Given a run with a place, when a member opens it, then date, time and place are visible on a phone without scrolling, and a map link, if set, opens in a maps app. Without a link there is no map button, so the app never guesses a location.
- [ ] Given the date, time or place was changed after first being set, then the page shows "Changed", the current value, and every earlier value crossed out.
- [ ] Given a run has started, then it stays in the list for 3 more hours (A9), after which only its link opens it.
- [ ] Given a cancelled run, then its page and its list entry say "Cancelled" and replies are closed. An organiser can reinstate it before its start time, with the same link and replies.

### R7. Members say whether they are coming
- [ ] Given an upcoming run, when a member replies, then they can change that reply until the start time.
- [ ] Given a run, when any member opens it, then they see the names of those coming and not coming, and the number coming (A6).
- [ ] Given a run's time or place changes, then replies are kept. Given its date changes, then replies are cleared and the prepared message asks people to reply again (A5).

### R8. The app prepares WhatsApp messages
- [ ] Given a run, when an organiser taps "Share in WhatsApp", then WhatsApp opens with the day, date, time, place (or "place to be confirmed") and run link filled in.
- [ ] Given an organiser has just changed the date, time or place of a run, or cancelled it, then the screen offers a message that starts with "CHANGED" or "CANCELLED" and gives the new details.
- [ ] Given WhatsApp is not on the device, then the organiser can copy the message instead.

### R9. Members can leave
- [ ] Given a member chooses to leave and confirms, then their name, email and replies are deleted.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Members | Name, email, role | App database | Until they leave or are removed |
| Runs | Date, time, place, map link, note, status | App database | 30 days after the run (A7) |
| Replies | Member, run, coming or not | App database | Deleted with the run or member |

External services:
- Email sending, for sign-in codes only. If it is down, signed-in members are unaffected; others see a message to try again later.
- WhatsApp, opened through a share link. No WhatsApp account or paid service is connected to the app.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| Two organisers edit the same run at once | The second to save is shown the first one's change and must confirm before replacing it |
| No signal at the meeting point | The last version of a run page seen on that phone still opens, marked with when it was last updated; a reply that fails to send says so and is not shown as saved |

## Constraints
- All times are the club's local time, set once during setup and never converted.
- Works in the current Safari on iPhone and Chrome on Android; nothing to install.
- The run page appears within 3 seconds on a 4G phone.
- The club has no technical person: everyday tasks, including those in R3, need no technical knowledge, and the build ends with a plain-language setup and handover guide.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: an app for the user's running club | |
| D2 | The first version is about organising runs | Posts get buried and people go to the wrong place |
| D3 | WhatsApp stays for chat | |
| D4 | Members only, by invitation; about 60 people | |
| D5 | Only organisers post and change runs; there are four | |
| D6 | Runs are Thursdays at 7pm with a changing place, plus an extra run some Sundays | |
| D7 | Changes are announced only through WhatsApp, with a message the app prepares and a person sends | |
| D8 | Everyone meets at one place and time per run | They split by pace once there |
| D9 | Members are adults only | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | 40 members within 4 weeks counts as success | About two thirds of the club | Only the target changes |
| A2 | Anyone with the invite link joins without approval | Fewer chores for four organisers | An approval step and waiting list are added |
| A3 | Sign-in is by emailed code, lasting 90 days | No passwords to forget | Another sign-in method replaces it |
| A4 | Four Thursdays are shown ahead | Enough to plan a month | One number changes |
| A5 | Moving a run to another date clears its replies | People agreed to a different day | Replies are kept and may be wrong |
| A6 | All members see who is and is not coming | It is a club whose members know each other | Lists become visible to organisers only |
| A7 | Past runs are deleted after 30 days, and there is no list of them | Nobody asked for a history, and it keeps little personal data | A history page is added and runs are kept longer |
| A8 | A web app, not an app store app | Opens straight from a WhatsApp link | Store accounts, reviews and two app versions are added |
| A9 | A run stays listed for 3 hours after it starts | Latecomers can still find the place | One number changes |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | Who owns and pays for the hosting, web address and email accounts? | The organisers | Step 7 | Build and test on the builder's computer, with test phones on the same network and sign-in codes caught locally; open no accounts for the club |
| Q2 | What privacy notice must members see when joining? | A privacy adviser or the club's athletics body | Step 7 | The join screen has a place for the notice; no real members are invited |

## Build order
1. Joining, sign-in and access control, with a way to set up the first organiser (R1, R2). Check: an invited test person gets in, and one without the link does not.
2. Roles, removing and leaving (R3, R9). Check: a removed test member loses access at once.
3. Adding, editing and showing runs (R5, R6). Check: a Sunday run can be added, moved and cancelled, and members cannot edit it.
4. Automatic Thursdays (R4). Check: four Thursdays appear, and a cancelled one does not return.
5. Replies (R7). Check: two test members reply and each sees the other.
6. WhatsApp messages (R8). Check: on an iPhone and an Android phone, a changed run produces the right message and its link opens the run.
7. Put it online with the handover guide, once Q1 and Q2 are answered. Check: all four organisers complete F1 and F3 on their own phones before members are invited.
