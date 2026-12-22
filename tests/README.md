# Test results

Seven interviews. A separate AI agent followed the skill; the developer's AI assistant played the user. Each folder has the transcript and the final spec.

| # | Case | Questions (interview + final round) | Result |
|---|---|---|---|
| 1 | [Vague](1-vague/transcript.md): "an app for my running club" | 5 + 2 | Pass. Within the limit of 10. |
| 2 | [Already precise](2-precise/transcript.md): a duplicate-file finder | 0 | Pass. Also approved, to test the handover. |
| 3 | [Existing codebase](3-existing-codebase/transcript.md): customers cancel bookings | 2 | Pass. Asked only for the refund rule, which is not in the [code](3-existing-codebase/project). |
| 4 | ["You decide" to everything](4-you-decide/transcript.md) | 2 | Pass. Both answers are under Assumptions, none under Decisions. |
| 5 | [Conflicting answers](5-conflicting-answers/transcript.md): reminders at work, but no phones | 5 | Pass. Asked which wins before anything else. |
| 6 | [Too large](6-too-large/transcript.md): "a competitor to Airbnb" | 9 + 1 | Pass. Proposed a first version in the first message. |
| 7 | ["Enough" after one round](7-enough/transcript.md) | 3 | Pass. Stopped, and listed what is unresolved with an interim default. |

## Every question, and how the build differs
Two of the offered answers for each question. The transcripts have all of them.

| Question | Answer one | Answer two |
|---|---|---|
| **1. Running club** | | |
| 1. Main problem to solve first? | Organising runs: schedule and attendance lists | Tracking running: run records, statistics, perhaps Strava |
| 2. Who can get in? | Invited members: accounts, invite links | Anyone can look: public pages with names hidden |
| 3. Who can post and change runs? | A few organisers: an organiser role | Any member: posting screen for all, author shown |
| 4. What do runs look like week to week? | Same time, changing place: weekly run created with the place "to be confirmed" | Different every time: no repeating schedule |
| 5. How do people hear of a late change? | Email to those coming: an email service | WhatsApp only: a prepared message to share |
| 6. One meeting point for all? (final round) | Yes: one page and one list per run | No: several groups inside each run |
| 7. Any members under 18? (final round) | No: an age confirmation when joining | Yes: parental consent and limited visibility of names |
| **3. Cancel a booking** | | |
| 1. What does a customer get back? | Full card refund: existing refund function | Credit: balances and a way to pay with them |
| 2. And when they cancel late? | Can cancel, no refund: a warning step | Cannot cancel online: the button disappears |
| **4. Book loans** | | |
| 1. What goes wrong today? | I forget who has a book: a plain list | It never comes back: reminder dates and notifications |
| 2. Where will you use it? | Phone only: no account, stored on the phone | Phone and computer: sign-in and online storage |
| **5. Chore tracker** | | |
| 1. What goes wrong today? | Chores are forgotten: due dates and reminders | Unfair split: a record of who did how much |
| 2. Where will you use it? | Own phones: online service, a way to tell who is who | One tablet: tap your name, no reminders when out |
| 3. Reminders at work, or no phones? | Agreement wins: tablet only | Reminders win: online service and phone notifications |
| 4. Who does each chore? | Turns: a rotation and swaps | Fixed person: no rotation |
| 5. What happens when a turn is missed? | Stays theirs: overdue display, turn still owed | Opens to anyone: name removed, no turn owed |
| **6. Airbnb competitor** | | |
| 1. What is it for? | Real business: real accounts, problem listings, legal questions | Prototype: sample listings, no real bookings |
| 2. Why use it instead of Airbnb? | A niche: listings and search built around it | Lower cost: host plans and billing |
| 3. How far does a booking go? | Request only: no payment on the site | Payment on the site: provider, refunds, payouts |
| 4. Where are the first listings? | One country: one currency and set of rules | Several: currencies, cross-border payouts, more rules |
| 5. Who pays the 8%? | Host: search price is the price paid | Guest: fee shown wherever a price appears |
| 6. What does search show for two big dogs? | Only places that fit: sizes and numbers matched | All dog-friendly places: rules shown, no matching |
| 7. A dog ruins a sofa? | Claim process, no deposit | Deposit secured and released, disputes decided |
| 8. Who sets the cancellation refund? | One rule for the site | Host picks from three policies, refunds differ per listing |
| 9. When does a new listing appear? | After approval: a review screen | At once: reporting and takedown |
| 10. Who pays for a refund mid-stay? (final round) | Host, from future earnings: track what each host owes | Host is paid after checkout: later payouts, no debts |
| **7. Dog grooming** | | |
| 1. Is a time booked straight away? | Yes: must know hours, lengths and what is booked | A request: accept and decline steps |
| 2. Where do you groom? | At the salon: time slots only | At the customer's home: address, area check, travel time |
| 3. Where are appointments kept today? | On paper: a new appointment book, with phone bookings | Digital calendar: a connection to it |

## What the tests changed in the skill
1. Specs were too long: about 2,350 words for a small script, now about 1,000. Length targets were added, and the checking agent now reports only guesses that matter.
2. After "enough", unresolved questions were hidden among the assumptions. They now go under Open questions.
3. Two questions did not say how each option would change the build. The skill now checks every option before sending.
4. A spec added search and name suggestions nobody asked for. An assumption may no longer add a feature.

The affected cases were run again. Cases 1, 4 and 5 ran after change 3, and case 4 after change 4. Cases 2, 3, 6 and 7 ran before changes 3 and 4 and were not repeated, because they did not show those faults.

## Known limits
- App specs still run over the 1,800-word target: up to about 2,570 words for the Airbnb case.
- Not tested: the multiple-choice pop-up in Claude Code (helper agents cannot use it, so questions were asked in chat), an existing spec as input, `--quick`, `--deep`, and the skill inside Claude, Codex or ChatGPT.
- One run per case. Another run will ask somewhat different questions.
