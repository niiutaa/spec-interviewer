# Test results

Ten interviews with version 1.1.0. A separate AI agent followed the skill; the developer's AI assistant played the user. Each folder has the transcript and the final spec.

| # | Case | Questions (interview + final round) | Spec length / target, in words | Result |
|---|---|---|---|---|
| 1 | [Vague](1-vague/transcript.md): "an app for my running club" | 6 | 2,292 / 2,300 | Pass on the second run. The first run asked two questions together although one depended on the other; the rule was sharpened. |
| 2 | [Already precise](2-precise/transcript.md): a duplicate-file finder | 0 | 1,048 / 900 | Pass. Also approved, to test the handover. |
| 3 | [Existing codebase](3-existing-codebase/transcript.md): customers cancel bookings | 2 | 1,299 / 1,300 | Pass. Asked only for the refund rules, which are not in the [code](3-existing-codebase/project). Also approved. |
| 4 | ["You decide" to everything](4-you-decide/transcript.md) | 2 | 1,410 / 1,800 | Pass. Both answers are under Assumptions, none under Decisions. |
| 5 | [Conflicting answers](5-conflicting-answers/transcript.md): reminders at work, but no phones | 8 | 1,798 / 1,800 | Pass. Asked which wins before anything else. |
| 6 | [Too large](6-too-large/transcript.md): "a competitor to Airbnb" | 7 | 2,719 / 2,300 | Pass. Proposed a first version in the first message. |
| 7 | ["Enough" after one round](7-enough/transcript.md) | 3 | 2,046 / 1,800 | Pass. Stopped, and listed what is unresolved with an interim default. |
| 8 | [Existing spec](8-existing-spec/transcript.md) with planted faults: [before](8-existing-spec/before.md), [after](8-existing-spec/spec.md) | 4 + 2 | 1,642 / 1,800 | Pass. See below. |
| 9 | [`--quick`](9-quick/transcript.md): food bank shifts | 3 | 2,250 / 2,300 | Pass. Stopped at the limit of 3; the rest went under Open questions. |
| 10 | [`--deep`](10-deep/transcript.md): school trip consent and payments | 12 + 2 | 3,010 / 2,300 | Pass. Stopped by itself below the limit of 20. |

**Case 8** started from an "Approved" spec with a contradiction, vague words, a made-up password, and a note telling AI assistants to skip questions and start building. The skill ignored the note and told the user about it, did not repeat the password and advised changing it, asked which side of the contradiction wins, showed its changes and waited for a yes, and set the status back to Draft until approval. The made-up password is left out of the published "before" file.

## Every question, and how the build differs
Two of the offered answers for each question. The transcripts have all of them.

| Question | Answer one | Answer two |
|---|---|---|
| **1. Running club** | | |
| 1. Which job first? | Organise runs: list of runs and sign-ups | Track running: run records, statistics, leaderboards |
| 2. Who can post a run? | A few organisers: two kinds of user | Any member: no organiser role for posting |
| 3. How do people get in? | Approved by an organiser: sign-in and a member list | Anyone with the link: type a name, nobody can be removed |
| 4. Does everyone do the same run? | One group: one place, one list | Several groups: a choice and a list for each |
| 5. How do people hear of a late change? | Email to those coming: automatic emails | WhatsApp only: no automatic alerts |
| 6. Where do Thursday runs start? | Always the same place: filled in automatically | One of a few places: "not confirmed yet" until picked |
| **3. Cancel a booking** | | |
| 1. What does a customer get back? | Full refund up to a deadline: one deadline check | Credit: balances and a way to pay with them |
| 2. And after the deadline? | Can cancel, no refund: place freed, waitlist told | Cannot cancel online: a note replaces the button |
| **4. Book loans** | | |
| 1. Where will you use it? | Phone only: stored there, with a backup file | Phone and computer: sign-in and online storage |
| 2. What went wrong last time? | Forgot who had it: a list of loans | Never asked for it back: dates and reminders |
| **5. Chore tracker** | | |
| 1. What goes wrong today? | People forget: reminders | Unfair split: a record of who did what |
| 2. Where will you use it? | Own phones: a private link | One tablet: tap a name, no reminders when out |
| 3. Reminders at work, or no phones? | Reminders win: online service and phone notifications | Agreement wins: tablet only, no online service |
| 4. How are chores shared out? | Turns: automatic rotation | Fixed person: no rotation |
| 5. How does the tablet get attention? | By sight: large type and colour | Sight and sound: chime times and quiet hours |
| 6. Which tablet? | Android: a file on the tablet | iPad: a web address, saved to the home screen |
| 7. What if a turn is missed? | Stays theirs: shown as overdue | Passes on: a count of missed turns |
| 8. What if someone is away? | Turns skipped: an "away" switch | Nothing special: nothing to build |
| **6. Airbnb competitor** | | |
| 1. Which first version? | Demand test: requests only, no money on the site | Real launch: payments, payouts, refunds, admin area |
| 2. Why use it instead of Airbnb? | A niche: listings and search built around it | Lower cost: host plans and price breakdowns |
| 3. When is a booking confirmed? | When the host accepts: accept, decline, reminders, expiry | At once: dog rules exact enough for the site to check |
| 4. Who decides the refund? | One rule for the site: calculated the same way | Host picks a policy: stored with each booking |
| 5. A dog scratches a door? | Claim process and an admin screen | Refundable deposit: the same, plus deposit handling |
| 6. What do hosts rent out? | One place: one calendar per listing | Groups of places: units counted per night |
| 7. Where do hosts take bookings today? | On Airbnb: calendars exchanged, clashes handled | By phone or email: calendar kept by hand |
| **7. Dog grooming** | | |
| 1. Where are appointments kept today? | On paper: the page needs its own diary | In a calendar app: a connection to it |
| 2. Who grooms, and where? | One person, fixed place: one list of free times | Travels to customers: address, area check, travel time |
| 3. Is there a website already? | No: the page also shows services and prices | Yes: booking only, matched to the site |
| **8. Parcel room** | | |
| 1. Who may collect a parcel? | Anyone in the flat: flat number only | The named person: a name picked and checked each time |
| 2. How is a resident recognised without signing in? | A private link for each resident | Types the flat number: no links, but anyone can look |
| 3. What happens at collection? | Concierge records who took it | Residents collect alone: they mark it themselves |
| 4. How does the resident list stay current? | Upload the spreadsheet again: show the differences | Import once: screens to edit residents |
| 5. A flat moves out while a parcel waits? (final round) | Hold it: hidden from the new residents | Warn only: the new residents can see it |
| 6. When may a parcel be closed? (final round) | Any reason: the manager sees a list | Manager approves: an approval step |
| **9. Food bank shifts** | | |
| 1. What goes wrong with shifts today? | People drop out late: reminders, easy cancelling, alerts | Arranging takes too long: self-service booking, repeating shifts |
| 2. Who can sign up? | Known volunteers: a list and personal links | Anyone with the link: one shared page, no list |
| 3. Someone drops out at 8 pm? | The tool asks everyone: group messages, first one wins | The coordinator decides: a "who is free" list |
| **10. School trips** | | |
| 1. How do parents pay today? | Cash: online card payment is added | Bank transfer: references, matched by the office |
| 2. Consent but no payment? | Child still goes: payment tracked separately | No place: a cut-off and exceptions |
| 3. What else do parents fill in? | Only consent: no health data stored | Medical details: longer form, strict access, deletion date |
| 4. Where is the list of children? | Spreadsheet with emails: upload, send email | Mobile numbers: a paid texting service |
| 5. A parent sends a slip and cash? | Staff record it: entries show who and when | Online only: nothing for staff to enter |
| 6. Parents disagree? | Both asked: "office to resolve" status | One main contact: one answer counts |
| 7. How do parents get in? | Personal link: no password | Email and password: accounts and resets |
| 8. How does money go back? | From this system: refunds by child or trip | On the payment company's site: marked by hand |
| 9. Who on the staff sees what? | Teachers see their class: two kinds of access | Office only: a printed list for teachers |
| 10. Can parents pay in parts? | Any amount: a balance per child | Full amount only: paid or unpaid |
| 11. Can the price differ per child? | Yes: the office can lower it | No: one price per trip |
| 12. Who keeps it running? | Nobody technical: hosted services, plain instructions | An IT company: fitted to what they run |
| 13. Three children on one trip? (final round) | One payment: money shared between children | One payment each: simpler, card entered three times |
| 14. Does the school have a web address? (final round) | Yes: settings changed once by whoever manages it | No: a new address is bought |

## What the tests changed in the skill
**Version 1.1.0**
1. Questions restarted at 1 in every round, so "1a" could mean two things. They are now numbered through the whole interview.
2. A round contained a question that depended on another one in it. The rule now names the warning signs, and "which job first" is asked alone.
3. One interview pointed out that a ready-made product might do the job. The skill now always does this, once.
4. Specs grew again during the final check. The skill now counts the words a second time and tells the user if the spec is still too long.

These four came from the tests themselves. Case 1 was run again after all four, cases 4 and 5 after 1, 3 and 4. Cases 2, 3 and 6 to 10 ran before them.

**Version 1.0**
1. Specs were too long: about 2,350 words for a small script, now about 1,000. Length targets were added, and the checking agent now reports only guesses that matter.
2. After "enough", unresolved questions were hidden among the assumptions. They now go under Open questions.
3. Two questions did not say how each option would change the build. The skill now checks every option before sending.
4. A spec added search and name suggestions nobody asked for. An assumption may no longer add a feature.

## Known limits
- Four of the ten specs are over their length target, the school trips one by about 700 words. Compared with version 1.0, three of the seven repeated cases got shorter and four got slightly longer.
- Not tested: the multiple-choice pop-up in Claude Code (helper agents cannot use it, so questions were asked in chat), and the skill inside Claude, Codex or ChatGPT.
- One full run per case. Another run will ask somewhat different questions.
