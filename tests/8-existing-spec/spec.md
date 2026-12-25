# Parcel room

Status: Approved (2026-12-25)
Date: 2026-12-25

## Summary
A web page for our apartment building (84 flats, one concierge). The concierge records parcels that arrive; residents are told and collect them. Today it is a paper book and parcels go missing.

## Success
Every recorded parcel is either still waiting, or shows who collected it and when, or why it was closed, until it is deleted.

## Scope
**First version**
- The concierge records a parcel for a flat
- The residents of the flat get an email
- The parcel is marked as collected
- The building manager keeps the resident list up to date by uploading the spreadsheet

**Out of scope**
- Sending parcels
- A mobile app

## Main flows
### F1. A parcel arrives and is collected
1. The concierge signs in, enters the flat number, takes a photo and saves.
2. The flat's residents get an email with their private link.
3. A resident opens the link and sees what is waiting.
4. The resident comes to the concierge, who chooses their name and marks the parcel as collected.

### F2. Residents move in or out
1. The building manager signs in and uploads the spreadsheet.
2. They see what will change, and confirm.

## Requirements
### R1. The concierge records a parcel
- [ ] When the concierge enters a flat number and a photo and saves, then the parcel appears in the waiting list with its arrival time within 5 seconds on a 4G phone (A1).
- [ ] When the flat is not one of the building's 84 or the photo is missing, then nothing is saved and the page says why. A flat with no listed residents is still accepted.
- [ ] When someone who has not signed in opens a concierge or manager page, then they see only the sign-in form (A2).

### R2. Residents are told
- [ ] When a parcel is recorded, then every resident of the flat gets an email within 5 minutes, containing their own private link.
- [ ] Given a parcel is still waiting, then the flat's residents get a reminder 2 days after it arrived, then every 7 days until it is collected, closed or held (A3, R6).
- [ ] When nobody in the flat has an email address, or the mail server refuses an email, then the concierge sees that on the parcel (A4).

### R3. Collecting is safe
- [ ] When the concierge chooses the collector's name from that flat's resident list, then the parcel is marked as collected and the name, date and time are saved. Nobody else can mark it.
- [ ] When the concierge corrects a wrong flat or a wrong "collected" mark, then the parcel shows the corrected state, and the old value and time of the change are kept with it. The right flat is then emailed as for a new parcel (A5).
- [ ] When the concierge closes a parcel as "returned", "entered twice" or "missing", then it leaves the waiting list, and the manager sees it in a list of closed parcels with the reason and time.

### R4. Residents can see their parcels
- [ ] When a resident opens their private link, then they see all parcels waiting for their flat except held ones (R6), and no other flat's, without signing in.
- [ ] When a link is unknown or no longer works, then no parcels are shown.

### R5. The building manager updates the resident list
- [ ] When the manager uploads the spreadsheet, then the page shows who will be added, changed and removed, and nothing changes until they confirm.
- [ ] When they confirm, then removed people get no more emails and their links stop working, and everyone else's links keep working (A8).
- [ ] When the file cannot be read, or any row has no name, an unknown flat or an invalid email, then the whole file is refused, the current list stays and the page names the rows. An empty email is allowed.

### R6. Parcels left behind after a move are held
- [ ] When an upload would remove everyone listed in a flat that has waiting parcels, then the manager is warned about those parcels before confirming.
- [ ] When they confirm, then those parcels are held: only the concierge sees them, and new residents of the flat get no emails about them and cannot collect them.
- [ ] When the concierge hands over a held parcel, then they choose the collector from the former residents' names; they can also close it as in R3.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Parcels | Flat, photo, arrival time, corrections, collector's name and time, or reason closed | The PHP hosting | 30 days after collection or closing; while waiting, no limit |
| Residents | Name, flat, email, private link | The PHP hosting, from the building manager's spreadsheet (A6) | Until removed by an upload; the names of former residents with a held parcel, until that parcel is deleted |

Email is sent through the building's SMTP account. The password is kept in the hosting settings as `SMTP_PASSWORD`, never in this file.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | Email only, no text messages | Cost |
| D2 | Anyone living in a flat may collect that flat's parcels | Families collect for each other |
| D3 | Hosted on the building manager's existing PHP web hosting | Already paid for |
| D4 | Residents see their parcels through a private, unguessable link of their own | |
| D5 | The concierge hands over every parcel and records who took it; residents cannot collect alone | |
| D6 | Each upload of the spreadsheet replaces the resident list | |
| D7 | The first reminder goes out after 2 days | |
| D8 | When everyone in a flat moves out, its waiting parcels are held for the former residents | |
| D9 | The concierge may close a parcel as returned, entered twice or missing, and the manager can see it | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | 5 seconds counts as "quickly" | Several parcels often arrive together | The target changes |
| A2 | One sign-in for the concierge and one for the manager | One person in each role | Stand-in concierges need their own sign-ins |
| A3 | Later reminders are weekly | Reminds without flooding inboxes | The timing changes |
| A4 | The concierge tells people without email in person. Emails that bounce later are not detected | Email is the only channel (D1) | Another way to reach them, or reading the sending mailbox, is needed |
| A5 | The concierge may correct mistakes without the manager | They are the one who sees the mistake | An approval step is added |
| A6 | The spreadsheet has one row per resident, with flat, name and email | The usual layout; the file has not been seen | The upload is built for a different layout |
| A7 | "Living in a flat" (D2) means being on the resident list; an unlisted partner or child cannot collect until the manager adds them | Otherwise the record of who took a parcel cannot be trusted | The concierge needs a way to enter another name |
| A8 | The same name in the same flat is the same person: a new email keeps their link; a new name or flat gives a new one | The spreadsheet has no other identifier | People need a fixed number in the spreadsheet |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | May the building store residents' names, emails and parcel photos this way, for this long, and what must residents be told? | The building manager, with a data protection adviser | Going live | Build and test with made-up residents only |
| Q2 | Which PHP version does the hosting run, does it offer a database, sending email and scheduled tasks, and what will the page's web address be? | Whoever looks after the hosting | Step 1 | Do not start step 1 |
| Q3 | What are the 84 flat numbers, and what do the spreadsheet's columns look like (a sample with made-up names)? | The building manager | Uploading the real spreadsheet | Use made-up flat numbers and the layout in A6 |

## Build order
1. Sign-in and the resident list (R5, R1 sign-in). Check: upload a made-up spreadsheet, confirm it, then upload one with a person removed and see the change listed.
2. Recording a parcel (R1). Check: save one from a phone; try a flat that does not exist.
3. Emails and the resident page (R2 without reminders, R4). Check: a test resident gets the email within 5 minutes, and the link shows only their flat's parcels.
4. Collecting, correcting, closing and holding (R3, R6). Check: collect a parcel and see the name and time; undo it; close another and find it in the manager's list; replace everyone in a flat and see that the new residents' link does not show the old parcel.
5. Reminders and deletion (R2, Data). Check: with test dates, reminders go out on days 2 and 9, and a parcel collected 31 days ago is gone with its photo.
