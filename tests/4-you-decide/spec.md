# Book loans

Status: Draft
Date: 2026-12-22

## Summary
A phone app for one person who lends books to people. It records which book went to whom and when, so the owner can always see where a book is. It is a list to look at; it does not remind or contact anyone.

## Success
- The owner can name who has any lent book by opening the app and looking at one list.
- A loan can be recorded while handing over the book, by filling in two fields.

## Scope
**First version**
- Record a loan
- See all books that are out
- Mark a book as returned
- Correct or delete a loan

**Out of scope**
- Reminders and return dates (idea)
- Ready-written messages to borrowers (idea)
- Use on a computer with the same list, accounts, sharing with a household (idea)
- Backup or export (idea; see A3)
- A catalogue of books that are not lent, barcode scanning, covers (idea)
- Books borrowed from others (idea)

## Main flows
### F1. Lend a book
1. The owner opens the app and sees the books that are out.
2. They choose to add a loan and enter the book and the borrower. The date is already set to today and can be changed.
3. They save, and the loan appears in the list.

### F2. Get a book back
1. The owner finds the loan in the list and marks it returned.
2. The loan moves from the "out" list to the "returned" list.

## Requirements
### R1. The owner can record a loan.
- [ ] Given the app is open, when the owner enters a book and a borrower and saves, then the loan is in the "out" list with today's date.
- [ ] Given the owner changes the date to an earlier day, when they save, then the loan shows that day.
- [ ] Given the book or the borrower is empty, when the owner tries to save, then nothing is saved and the missing field is pointed out.

### R2. The owner can see every book that is out.
- [ ] Given there are loans, when the app opens, then the first screen lists every unreturned loan with book, borrower and date lent, the longest-lent first.
- [ ] Given nothing is out, when the app opens, then the screen says so and offers to add a loan.

### R3. The owner can mark a book as returned.
- [ ] Given a loan is out, when the owner marks it returned, then it leaves the "out" list and appears in the "returned" list with today as its return date.
- [ ] Given a loan was marked returned by mistake, when the owner reverses it, then it is back in the "out" list with its original date lent.

### R4. The owner can correct or delete a loan.
- [ ] Given any loan, out or returned, when the owner changes its book, borrower, date lent or (if returned) return date and saves, then the lists show the new values.
- [ ] Given any loan, when the owner deletes it and confirms, then it is gone from both lists.

### R5. The list stays on the phone and works without a connection.
- [ ] Given loans were saved, when the app is closed and the phone restarted, then all loans are still there.
- [ ] Given the app was opened from the home screen once before, when the phone is in flight mode, then R1 to R4 still work.
- [ ] Given the app is in use, when its network traffic is inspected, then no book or borrower is sent anywhere.

### R6. Loans can only be recorded once the app is on the home screen.
- [ ] Given the address is opened in the phone's browser, when the page loads, then it shows how to add the app to the home screen and offers no way to add a loan (A4).
- [ ] Given the app is opened from the home screen, when it loads, then the "out" list is shown.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|
| Loan | Book, borrower's name, date lent, date returned | On the phone only | Until the owner deletes it, or the phone's copy is lost (A3) |

External services: none, apart from the web address the app is installed from (A6). If that address is unavailable, the installed app still works.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| The same book title is already out | The loan is saved as a separate one; the owner may have two copies |
| The phone cannot save the loan | The owner is told it was not saved, and what they typed stays on screen |

## Constraints
- Text and controls are usable on a 360-pixel-wide phone screen without scrolling sideways.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: something to keep track of the books the owner lends to people | |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | The problem to solve is forgetting who has a book, not getting books back. The owner left this to us. | It is the closest reading of "keep track", and the smallest build | Each loan gets a reminder date with notifications, or a ready-written message to the borrower |
| A2 | It is used on one phone, by one person. The owner left the device to us. | The phone is at hand when a book is lent | A shared or synced list needs sign-in and online storage; a computer version needs a different layout |
| A3 | There is no backup. The list is lost if the phone is lost, the app is removed, or the browser's site data is cleared; in rare cases the phone may clear it itself when storage is full. | It keeps the first version small | Add a way to save the list to a file and load it again |
| A4 | It is a web app that is added to the phone's home screen, not an app-store app. It must be on the home screen before use, because an iPhone can keep separate lists for the browser and the home-screen app. | It works on iPhone and Android without a store account | A store app needs a developer account and a build for each kind of phone |
| A5 | Returned loans are kept in a second list. | It allows a mistaken "returned" to be reversed | Returned loans are deleted instead and the second list goes |
| A6 | The app is published at one fixed https address, on a free hosting service, in an account the owner creates. | The app cannot be installed without an address, and the owner should control it | Loans are tied to the address: changing it later starts an empty list, so choose another host before the first real loan |

## Open questions
None.

## Build order
1. An empty app at its fixed address that can be added to the home screen (R6). Check: the browser shows the instructions; the home-screen app shows an empty "out" list. The owner's hosting account is needed here (A6).
2. Add a loan and list the books that are out, stored on the phone (R1, R2, first check of R5). Check: add two loans with different dates, restart the phone, and see both in the right order.
3. Mark as returned and reverse it (R3). Check: move one loan to "returned" and back; its date lent is unchanged.
4. Correct and delete (R4). Check: change a borrower's name and a return date, then delete the loan.
5. Use without a connection, and nothing sent (rest of R5). Check: in flight mode, open the app from the home screen and add a loan; online, inspect the traffic and find no book or borrower in it.
