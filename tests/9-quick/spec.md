# Food bank volunteer shifts

Status: Draft
Date: 2026-12-25

## Summary
A web tool where the food bank's roughly 40 regular volunteers put themselves down for shifts from their phones. Its main job is late drop-outs: today people drop out the evening before and nobody finds out until the morning. The tool makes a drop-out known at once and looks for a replacement by itself.

## Success
- When a volunteer drops out, the coordinator is alerted within 2 minutes (A4), not the next morning.
- A place given up before 22:00 the evening before (A6) can be filled that same evening with no action by the coordinator.
- At any time the coordinator can see who is coming to each shift and how many places are open.

## Scope
**First version**
- A volunteer list kept by the coordinator, with a personal link for each person
- Shifts with a fixed number of places, which volunteers take and give up themselves
- A reminder the day before, with a way to say "I can't come"
- An automatic request for a replacement, where the first to accept gets the place

**Out of scope**
- Open sign-up or applications from people not on the list
- Stand-by lists, and sending requests to volunteers picked one by one
- Automatic requests for places that nobody ever took (idea)
- Waiting lists for full shifts (idea)
- Recording attendance or hours (idea)

## Main flows
### F1. Set up
1. The coordinator adds volunteers, and each is sent their personal link.
2. The coordinator adds shifts.

### F2. Take a place
1. The volunteer opens their link and sees the upcoming shifts.
2. They take a place and see it under their own shifts.

### F3. Drop out late
1. The volunteer gets the reminder and taps through to "I can't come".
2. The coordinator is alerted and the other volunteers are asked.
3. The first to accept has the place, and the coordinator is told who it is.

## Requirements
### R1. Only volunteers on the coordinator's list can see or take shifts
- [ ] When the coordinator adds a name and mobile number, then that person is sent a personal link that signs them in without a password.
- [ ] When someone opens the site without a valid link, then they see no shifts and no names.
- [ ] When the coordinator issues a new link for a volunteer, then the old one stops working.
- [ ] When a volunteer looks at a shift, then they see how many places are left but not who else is coming (A1).

### R2. The coordinator manages shifts
- [ ] When the coordinator saves a date, start time, end time and number of places, then the shift appears to all volunteers.
- [ ] When the coordinator opens a shift, then they see the name and number of everyone on it, and the open places.
- [ ] When the coordinator changes the time of a shift or cancels it, then everyone on it is sent a message. After a time change they keep their place.
- [ ] When the coordinator sets fewer places than people already on the shift, then the change is refused with the reason.

### R3. Volunteers take places themselves
- [ ] When a volunteer takes an open place, then it is theirs at once, without approval.
- [ ] Given one place left, when two volunteers take it at the same moment, then exactly one gets it and the other is told it is gone.
- [ ] When a volunteer tries to take a shift that overlaps one they already have, then it is refused with the reason.

### R4. Volunteers are reminded the day before
- [ ] When it is 17:00 on the day before a shift (A2), then everyone on it is sent a message with the time and a link to a page with an "I can't come" button.
- [ ] When a volunteer does not respond to the reminder, then they keep their place and count as coming (A3).

### R5. A drop-out is known at once
- [ ] When a volunteer confirms "I can't come", at any time before the shift starts, then their place opens and the coordinator is alerted within 2 minutes, day or night, by text and email (A4).
- [ ] When the coordinator marks someone as not coming, or puts someone on a shift after a phone call (A10), then the same happens as if the volunteer had done it.

### R6. The tool looks for a replacement by itself
- [ ] Given the shift starts within 48 hours (A5), when a place is given up, then every volunteer who is not on that shift or an overlapping one is sent a request. People who dropped out of that shift are not asked.
- [ ] When a place is given up between 22:00 and 07:00 (A6), then the request goes out at 07:00. The coordinator's alert, sent at once, says that nobody has been asked yet.
- [ ] When another person drops out of the same shift within 2 hours of a request, then that request covers both places. After 2 hours, a new request goes to everyone (A7).

### R7. The first to accept gets the place
- [ ] When a volunteer opens the link in a request, then they see the shift and an "I'll take it" button. Opening the link alone accepts nothing.
- [ ] When a volunteer accepts while the shift has an open place, then they see that it is theirs and the coordinator is told who accepted. If the shift is full, they are told so and are not added.
- [ ] Given fewer people have accepted than dropped out (A11), when 2 hours have passed since the request, or it is 1 hour before the shift if that is sooner (A8), then the coordinator is told how many places are unfilled. Volunteers can still accept until the shift starts.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Volunteers | Name, mobile number, personal link | The tool's database | See Q3 |
| Shifts and places | Date, times, number of places, who is on it, who dropped out | The tool's database | See Q3 |
| Coordinators | Name, mobile number, email | The tool's database | While they are coordinators |
| Messages | Recipient, purpose, whether it was delivered | The tool's database | See Q3 |

A text message service sends reminders, requests and alerts (Q1). An email service sends the coordinator's alerts and sign-in links.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| A text cannot be delivered | The volunteer's place or drop-out is still saved. The coordinator sees who was not reached. |
| The text service is down | Messages are retried until the shift starts, but requests not between 22:00 and 07:00. The coordinator's alert still arrives by email. |
| A volunteer is removed from the list | Their link stops working, and each future place they held is treated as a drop-out (R5, R6). |
| A shift is cancelled while a request is open | The request closes, and its link says the shift is cancelled. |

## Constraints
- Works in the browser of a phone, with nothing to install.
- Volunteers' numbers are visible only to coordinators.
- All times are the food bank's local time, set once at installation.
- No real volunteer details are entered until Q3 is answered. Build and test with invented people.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: volunteers sign up for shifts at the food bank | |
| D2 | The main problem to solve is late drop-outs, using reminders, easy cancelling and alerts to the coordinator | People drop out the evening before and nobody finds out until the morning |
| D3 | Only volunteers already known to the food bank can sign up, each with a personal link and no password | There are about 40 regulars |
| D4 | After a drop-out the evening before, the tool messages every volunteer not on that shift, and the first to accept has the place. The coordinator is told about the drop-out and when the place is filled | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | Volunteers cannot see who else is on a shift | Shares the least personal data | Names are added to the shift page |
| A2 | The reminder goes out at 17:00 the day before | Leaves the evening to find a replacement | Another time, or a second reminder |
| A3 | No response to the reminder means the person is coming | Asks nothing of people who are coming | Everyone must confirm, and silence alerts the coordinator or opens the place |
| A4 | The coordinator is alerted within 2 minutes by both text and email, even at night | One missed message would repeat today's problem | One channel, or no alerts at night |
| A5 | Everyone is messaged only if the shift starts within 48 hours. For earlier drop-outs the place reopens in the list and the coordinator is told | Avoids messaging 40 people about places likely to fill anyway | A longer limit, or a request after every drop-out |
| A6 | Volunteers get no requests between 22:00 and 07:00 | Avoids waking 40 people. For an 08:00 shift this leaves one hour to find someone | Requests go out at any hour |
| A7 | Drop-outs from one shift within 2 hours share one request | Fewer messages in one evening | One message per drop-out |
| A8 | The coordinator hears that a place is unfilled after 2 hours | Leaves time to phone someone the same evening | Another delay |
| A9 | One food bank at one location, with one or more coordinators who all get the alerts and sign in with a link sent by email | You mentioned one food bank | Shifts and alerts are kept apart by location |
| A10 | The coordinator can put a volunteer on a shift | Otherwise a place filled by phone still shows as open | Only volunteers take places |
| A11 | "Unfilled" counts only places given up, not places nobody ever took | Avoids alerts about shifts that were never full | Alerts until every place is taken |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|
| Q1 | Should messages go by text, which costs money for each message (up to about 40 per late drop-out), or by free email, which may not be read the same evening? Who holds and pays for the message and hosting accounts? | You | Step 7 | Built for text messages, with a test mode that records messages instead of sending them. Runs only on the builder's computer. If you choose email, the volunteer list needs email addresses |
| Q2 | Do some jobs need training or clearance, such as driving? | You | Step 2 onwards: costly to change later | All places are equal and any volunteer can take any of them |
| Q3 | What must volunteers agree to before their details are stored and they are messaged? How long may the details be kept? Are any volunteers under 18, and what rules apply to them? | The person responsible for data protection and safeguarding at the food bank | Step 7 | No real volunteer details are entered |
| Q4 | Do regulars come to the same shift every week? | You | Step 2 onwards: costly to change later | The coordinator adds each shift, and volunteers sign up for each one separately |

## Build order
1. Volunteer list, personal links and coordinator sign-in (R1). Check: a valid link shows the volunteer's page, and an old or missing link shows nothing.
2. Shifts (R2, without messages). Check: a shift the coordinator adds appears on a volunteer's page.
3. Taking places (R3). Check: two people taking the last place at once leaves exactly one on the shift.
4. Messages in test mode, with reminders and shift-change notices (R4, R2). Check: at 17:00 the day before, one reminder is recorded for each person on the shift.
5. Drop-outs, requests and accepting (R5, R6, R7). Check: a drop-out at 20:00 for the next morning records the alert and the requests, two people accept at once, one gets the place, and the coordinator is told.
6. Failures and removals (Edge cases). Check: with the text service switched off, a drop-out is still saved and the coordinator still gets the email.
7. After Q1 and Q3 are answered: build what the Q3 answer requires (such as recording agreement and deleting old records), then switch on real sending and add real volunteers. Check: a trial shift with two real people runs through F3 on their own phones.
