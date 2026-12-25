# Book Loans

Status: Draft
Date: 2026-12-25

## Summary
A small phone app for one person who lends books to people they know. It shows which books are out, who has each one and since when, so that no loan depends on memory.

## Success
- With the app open, the owner can say who has any lent book without looking anywhere else.
- A loan can be recorded while handing the book over, even with no signal.

## Scope
**First version**
- Record a loan, see what is out, mark a book returned
- Look back at returned loans
- Correct or delete an entry
- Save a backup copy and restore it

**Out of scope**
- Reminders and dates to ask by (idea)
- A catalogue of all the owner's books (idea)
- The same list on several devices, or shared with other people (idea)
- Books the owner borrows from others (idea)
- Search, name suggestions, barcode scanning, cover pictures, messages to borrowers (ideas)

## Main flows
### F1. Lend a book
1. The owner opens the app from the phone's home screen and chooses to add a loan.
2. They enter the book and the person, and save.
3. They see the loan in the list of books out.

### F2. Get a book back
1. The owner finds the loan in the list and marks it returned.
2. The loan moves from the books out to the returned loans.

### F3. Move to a new phone
1. The owner saves a backup on the old phone and gets the file to the new one.
2. They add the app to the new phone's home screen and restore the file there.

## Requirements
### R1. The owner can record a loan
- [ ] When they enter a book and a person and save, then the loan appears among the books out.
- [ ] When the book or the person is empty, then nothing is saved and the missing field is pointed out.
- [ ] When they add a loan, then the date lent is already set to today and can be changed to an earlier date, but not to a future one.

### R2. The first screen shows every book that is out
- [ ] When the app opens, then each book out is shown with its person and date lent, longest out first.
- [ ] When nothing is out, then the screen says so and offers to add a loan.

### R3. The owner can mark a book returned
- [ ] When they mark a loan returned, then it leaves the books out and appears among the returned loans with today as its return date (A3).
- [ ] When they undo a return, then the loan is out again with its original date lent.

### R4. The owner can correct or delete any loan
- [ ] When they change the book, the person or a date and save, then the lists show the new values.
- [ ] When they set a return date earlier than the date lent, then it is not saved and they are told why.
- [ ] When they delete a loan, then the app asks first, and deletes only after a yes.

### R5. Loans stay on the phone and work without a connection
- [ ] Given the app was opened once from the home screen while online, when the phone is in flight mode, then it opens and every action in R1 to R4 works.
- [ ] When the app is closed or the phone restarted, then every saved loan is still there.
- [ ] When a new version of the app is put online, then existing loans are unchanged.

### R6. The app is used only from the home screen
- [ ] When its address is opened in an ordinary browser tab, then it shows how to add the app to the home screen, and no loans can be entered there.

### R7. The owner can back up and restore everything
- [ ] When they save a backup, then they get one file with all loans, out and returned, to store where they choose.
- [ ] When they choose a backup to restore, then the app says how many loans the file holds and how many it will replace, and continues only after a yes.
- [ ] When the restore finishes, then the lists match the backup exactly.
- [ ] When the file is damaged or is not a backup from this app, then nothing changes and the app says why.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Loans | Book, person, date lent, date returned | Only on the phone | Until the owner deletes them |
| Backup file | All loans, readable by anyone who has the file | Where the owner puts it | Until the owner deletes it |

External services: a web host delivers the app itself and never receives loans. If it is unavailable, an installed app keeps working (R5).

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| The same book is recorded as out twice | Allowed; the owner may have two copies |
| The phone cannot save a loan, for example because storage is full | The app says it was not saved and keeps what was typed on screen |
| A restore stops halfway | The loans from before the restore are still there |
| The phone is lost, or the app is removed from it | Loans since the last backup are gone; the backup screen says this |

## Constraints
- No account, no tracking, and no loan data sent anywhere by the app.
- The web address must stay the same after the first real use: phones tie stored data to the address, so a new one would open an empty list.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: keep track of the books I lend to people | |
| D2 | Build my own instead of using a note, a spreadsheet or an existing app | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | It is used on one phone, by the owner alone ("you decide") | The phone is at hand when a book is lent | Several devices or people need a sign-in and online storage |
| A2 | The main problem is forgetting who has a book ("you decide") | The most likely reason to want a record | Forgetting to ask needs reminders; not knowing what you own needs a catalogue |
| A3 | Returned loans are kept, not deleted | A mistaken return can be undone | Marking a book returned deletes the loan, and the returned list goes |
| A4 | It is a web app added to the home screen, for current iPhones and Android phones | One build for both, with no app store | An app store version is a different build, with store accounts and possible fees |
| A5 | It is put on a free web host, under an account the owner creates | An app like this needs a web address to be installed | Another host changes only the last build step, if chosen before first use |

## Build order
1. Add a loan and see it in the list (R1, R2). Check: add three loans with different dates; the longest out is on top.
2. Mark returned, undo, correct and delete (R3, R4). Check: do each once and see both lists change.
3. Backup and restore (R7). Check: back up, delete a loan, restore, and it is back; then try a damaged file and see that nothing changes.
4. Once the owner has created the host account and agreed the final address, put the app there, make it installable, and make it work offline (R5, R6). Record no real loans before this. Check: on a real phone, add it to the home screen, record a loan in flight mode, restart the phone, and see the loan. Then publish a small change and see the loan again.
