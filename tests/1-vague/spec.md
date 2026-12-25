# Running club runs app

Status: Draft
Date: 2026-12-25

## Summary
A private app where about 60 members of one running club see where and when the next run is, and say whether they are coming. Four organisers keep the details right. It replaces run announcements in WhatsApp, which get buried, so that people turn up at the wrong place. WhatsApp stays for chat.

## Success
- Over the first 8 Thursdays (A1), nobody goes to the wrong meeting point because they missed or misread a message.
- Any member can find the next run's time and meeting point by opening one link, without scrolling through WhatsApp.

## Scope
**First version**
- A list of upcoming runs: every Thursday at 7pm, added automatically, and extra runs added by hand
- Saved meeting places, and a "not confirmed yet" state
- Saying you are coming, and seeing who else is
- Emails when a run changes or is cancelled, and a ready-written WhatsApp message
- Joining with an organiser's approval

**Out of scope**
- Chat, which stays in WhatsApp
- Pace groups inside a run: the club splits on the night
- Ideas: reminding organisers when a Thursday has no place yet; phone notifications; changing the regular day and time inside the app; bringing guests; limits on numbers; run statistics; membership fees; a public page for newcomers

## Main flows
### F1. Joining
1. A person opens the club link, and gives their name and email.
2. An organiser approves them.
3. They see the upcoming runs.

### F2. A normal Thursday
1. The run is already listed, with its place not confirmed.
2. An organiser picks one of the saved places and sends the WhatsApp message.
3. Members open the link and say they are coming.

### F3. A late change
1. An organiser changes the place or time, or cancels.
2. Everyone coming is emailed.
3. The organiser sends the ready-written WhatsApp message.

### F4. An extra run
1. An organiser adds a run with its date, time and place.
2. It appears in the list, and continues as in F2.

## Requirements
### R1. Only approved members can see anything about the club
- [ ] When someone who is not an approved member opens any link to the app, they see only the sign-in and join page: no runs, places or names.
- [ ] When someone asks to join, they must confirm their email address and that they are 18 or over, and then wait for approval.
- [ ] When an organiser approves a request, that person is emailed and can sign in. When one declines, the request is deleted without an email, and the person can ask again (A8).
- [ ] While requests are waiting, organisers see them in the app and get at most one email a day about them (A2).

### R2. Members sign in as themselves
- [ ] When a member enters their email address, they receive a code that signs them in, with no password (A3).
- [ ] Given a member signed in on a phone, when they open the app there within the next 90 days, they are still signed in (A3).
- [ ] Given a signed-out member opened a link to a run, when they sign in, they arrive at that run.

### R3. Organisers manage people
- [ ] An organiser can make a member an organiser, and undo it.
- [ ] When an organiser removes a member, that person loses access at once and their name and email are deleted everywhere, including from past runs.
- [ ] The last remaining organiser cannot be removed or made an ordinary member.
- [ ] Only organisers see the member list and email addresses. Ordinary members see names only on a run's list of who is coming (A4).

### R4. The next run is the first thing members see
- [ ] When a member opens the app, the next run is at the top with its day, date, time and meeting point, or "Meeting point not confirmed yet".
- [ ] A run stays at the top until the end of its day, even if it has started or is cancelled, so nobody mistakes next week's details for tonight's.
- [ ] When a member taps a confirmed meeting point, their phone's map opens at that spot.
- [ ] When a member returns to the app after leaving it open, it shows the current details within 5 seconds on a 4G phone (A5).

### R5. Thursday runs appear by themselves
- [ ] At any time, the next 4 Thursdays are listed at 7pm local time (A6), each "Meeting point not confirmed yet" until an organiser picks a place.
- [ ] Given a Thursday was cancelled or changed, when the app adds later Thursdays, that one stays as the organiser left it.

### R6. Only organisers add and change runs
- [ ] An organiser can add a run on any date, and change the date, time, place and notes of any upcoming run. Notes are optional, for example distance.
- [ ] For the place, they can pick a saved place or enter one for that run only, by name and a pin they put on a map. They can also leave it unconfirmed.
- [ ] Organisers can add, change and remove saved places, each with a name, a map pin and optional directions.
- [ ] When an organiser moves a saved place's pin, upcoming runs there move too and follow R8, with one email per person however many runs are affected. Correcting its name or directions updates those runs without an email or a "Changed" label. Removing a place leaves runs already using it as they are.

### R7. Members say whether they are coming
- [ ] Until a run starts, a member can say they are coming, and change their mind, with one tap each.
- [ ] Every member can see the names and number of people coming.

### R8. Changes reach everyone who is coming
- [ ] When an organiser changes the date, time or place of an upcoming run, or cancels it, everyone coming is emailed within 5 minutes (A5) with the old and new details and a link.
- [ ] When a place is confirmed for the first time, people who already said they are coming are emailed it (A7). This does not count as a change: the run is not marked "Changed".
- [ ] A changed run shows "Changed", with the old and new details, and a cancelled one "Cancelled", until the end of its day.
- [ ] Changing only the notes sends no email.

### R9. The app writes the WhatsApp message
- [ ] For any upcoming run, an organiser can open WhatsApp with a message already written: day, time, place, anything changed or cancelled, and a link to the run. They choose the group and send it.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Members | Name, email, role | The app's database | Until removed, then deleted (Q1) |
| Join requests | Name, email | The app's database | Until approved or declined (A8, Q1) |
| Runs and who is coming | Date, time, place, notes, names | The app's database | 30 days after the run (A8, Q1) |
| Saved places | Name, map position, directions | The app's database | Until removed |

- Email service: sends codes and alerts. Failures are covered below.
- WhatsApp: opened with a message ready. The app cannot post to the group or read it.
- The phone's map app: opened from a meeting point.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| A change is saved but the emails fail | The change stands. The organiser is told who was not emailed, and to use WhatsApp. |
| A sign-in code cannot be sent | The app says so and asks the person to try again later. People already signed in are not affected. |
| Two organisers edit one run at the same time | The second to save is shown the first one's change and must confirm before replacing it. |
| A run was cancelled by mistake | An organiser can restore it. Everyone who was coming is still listed, and is emailed. |
| The phone has no signal | The app says it cannot load the latest details. It never shows an old place as if it were current. |

## Constraints
- Works in the browser on current iPhones and Android phones, with nothing to install (A9).
- The organisers are not technical: everything in R3, R5 and R6 is done inside the app, and the build includes written steps for putting it online and naming the first organiser.
- Running costs stay under about 10 a month in the club's currency (A10).
- The email service can send at least 200 emails in an hour (A5).

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: an app for the user's running club | |
| D2 | The first version only organises runs | Runs posted in WhatsApp get buried and people go to the wrong place |
| D3 | Build their own, rather than use an existing product | |
| D4 | WhatsApp stays for chat | |
| D5 | Only named organisers, currently four, post and change runs | |
| D6 | People ask to join and an organiser approves them; adults only | |
| D7 | One group, one meeting point and one list per run | They split by pace once there |
| D8 | Runs are on Thursdays at 7pm, plus an extra run some Sundays | |
| D9 | Changes and cancellations are emailed to everyone coming, and the app writes a WhatsApp message | |
| D10 | Thursdays are added automatically; an organiser picks the place from saved ones, currently three | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Success is judged over 8 Thursdays | Long enough to include some changes | Only the measure changes |
| A2 | Organisers are emailed about join requests at most daily | Nobody is left waiting unnoticed | Change how often, or remove it |
| A3 | Sign-in uses an emailed code and lasts 90 days | No passwords to forget | A different sign-in is built |
| A4 | All members see who is coming; only organisers see emails | Members need to know who to expect | Show attendance to organisers only, or the member list to everyone |
| A5 | 5 seconds, 5 minutes and 200 emails an hour | Enough for a change made at 5pm for 7pm | Targets change |
| A6 | 4 Thursdays ahead, in the club's time zone, set when it goes online | A month is enough to plan | Change one setting |
| A7 | Confirming a place emails those already coming | They signed up without knowing where | Fewer emails; members must check the app |
| A8 | Old runs are deleted after 30 days, declined requests at once and without an email | Nobody asked for history | Keep more, and add a way to see it; add a "declined" email |
| A9 | A website opened from a link, not an app-store app | One version for all phones, no store fees | Adds app-store builds and accounts |
| A10 | About 10 a month is acceptable | Enough for 60 people | Limits which services can be used |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | What do the privacy rules in the club's country require for members' names, emails and attendance: what to tell them, how long to keep it, how to delete it? | The club committee, with a data protection adviser | Inviting real members (step 7) | Build and test with invented people only |
| Q2 | Who will own and pay for the hosting, web address and email accounts? | The organisers | Putting it online (step 7) | Build and test on the builder's computer |

## Build order
1. Sign-in, joining and approval (R1, R2). Check: an unapproved person sees no club information; an approved one signs in with a code.
2. Managing people (R3). Check: a removed member loses access at once; the last organiser cannot be removed.
3. Saved places, and adding and changing runs (R6). Check: an organiser adds a Sunday run at a one-off place; a member cannot.
4. Automatic Thursdays and the members' view (R4, R5). Check: 4 Thursdays are listed as not confirmed, and a cancelled one does not come back.
5. Saying you are coming (R7). Check: two members sign up, one withdraws, and the list is right for both.
6. Emails and the WhatsApp message (R8, R9). Check: moving a run emails only those coming, confirming a first place does not mark it "Changed", and WhatsApp opens with the new place. Use test inboxes until step 7.
7. Put it online, once Q1 and Q2 are answered. Check: on one iPhone and one Android phone, go through F1 to F4 with real emails and links opened from WhatsApp.
