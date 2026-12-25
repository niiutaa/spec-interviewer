**User:**

/spec-interviewer something to keep track of the books I lend to people

---

**Skill:**

Here is how I understand the idea. Please correct anything that's wrong.

You lend books to people you know and want one place that shows which book is with whom and since when. It's for you alone; the people who borrow don't use it (my guess). It works if you can see at a glance what is out and who has it, and you get more of your books back (my guess).

One thing to check first: a shared note or a spreadsheet with the columns book, person, date lent and date returned may be enough. Some home-library apps also record loans. If you'd rather have your own, just answer the questions below.

**1. Where would you use it?**
- **a) On my phone (Recommended).** You can record a loan as you hand the book over. The list is kept only on that phone with no account, so the build needs a way to save a backup copy in case you lose the phone.
- **b) On my computer.** It is laid out for a large screen and the list is kept only on that computer. You would add loans later, when you're back at your desk.
- **c) On both, with the same list.** This needs a sign-in and online storage, so it is more to build and to keep running.

**2. Think of the last time a loan went wrong. What happened?** If more than one fits, name the one that matters most.
- **a) I couldn't remember who had the book.** The build is a list of loans: book, person, date lent, and a way to mark it returned.
- **b) I knew who had it, but never got round to asking for it back.** The build is the same list, plus a date to ask by and a reminder sent to you. Reminders add noticeably more work.
- **c) I wasn't sure whether I had lent it, lost it or never owned it.** The build is a catalogue of all your books, each marked as at home or lent. You would have to enter your whole collection first.

You can reply with something like "1a, 2b", or in your own words. "You decide" is fine too.

---

**User:**

I'd rather have my own. You decide, all of them.

---

**Skill:**

The spec for your own book-loan tracker is ready for you to read: `specs/book-loans.md`

**Summary**
- It's a phone app just for you, showing which books are out, who has each one and since when. The longest-out book is at the top.
- You can record a loan, mark a book returned, undo that, and correct or delete an entry. Returned loans stay viewable.
- It works without a signal, needs no account to use, and keeps your loans only on your phone.
- You can save a backup file and restore it. If you lose the phone, anything since your last backup is gone.
- Reminders, a full catalogue of your books, and sharing are left out and listed as ideas.

**Three assumptions worth checking**

You left both questions to me, so the first two are my choices.
1. **One phone, used only by you.** If you also want it on a computer, it needs a sign-in and online storage, which is a bigger build.
2. **The main problem is forgetting who has a book.** If you really forget to ask for books back, it needs reminders. If you lose track of what you own, it needs a catalogue.
3. **It's a web app you add to your home screen, for iPhone or Android.** If you want it from an app store, that is a different build, with store accounts and possible fees.

**How it was checked**

A separate read-only agent (type: Explore) read only the spec, without seeing our conversation. It found no contradictions and one gap: the web address has to be settled before you record real loans, because changing it later would open an empty list. I changed step 4 of the build order so that you create the web host account and agree the final address first. Nothing blocks steps 1 to 3.

Do you approve the spec, or would you like changes? Once you approve, I'll mark it approved and give you one line to start the build in a new session.
