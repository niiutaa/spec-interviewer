**User:**

/spec-interviewer A Python 3.11+ command-line script, standard library only, called `dupes`. Usage: `dupes FOLDER [--json]`. It is for me, on my Mac, to find duplicate photos before I tidy up by hand. It walks FOLDER recursively and finds files with identical contents (compare size first, then SHA-256). It never deletes, moves or changes anything. Ignore hidden files and folders, symlinks and empty files. Print each group of duplicates with the full paths, one per line, a blank line between groups, sorted by wasted space with the largest first, then a last line with the number of groups and total wasted bytes. With --json print one JSON array of {"size", "sha256", "paths"} instead and nothing else. If a file cannot be read, write a warning to stderr and carry on. Exit code 0 if no duplicates, 1 if there are some, 2 for wrong usage or if FOLDER does not exist. Must handle 50,000 files using under 500 MB of memory. Tests with pytest. No config file, no progress bar.

---

**Skill:**

The spec for `dupes` is ready for you to approve. You want a read-only command for your Mac that finds byte-for-byte identical photos, so you can tidy up by hand. Your request already settled everything that would have been worth asking, so I have no questions. I filled the small gaps with assumptions, which are listed in the spec.

**Spec:** `specs/dupes.md`

**Summary**
- `dupes FOLDER [--json]` is one executable file, using Python 3.11+ and only the standard library. It never changes anything.
- It groups identical files by size, then SHA-256, with the most wasted space first and totals on the last line.
- It skips hidden files, symlinks and empty files. Anything it can't read gets a warning, and the run continues.
- Exit codes are 0 for no duplicates, 1 for some, and 2 for wrong usage, an unusable folder or a crash.
- The build has five steps, each with its own check. The last one measures memory with 50,000 files.

**The 3 assumptions most worth checking**
1. **Photos libraries inside FOLDER are skipped, with a warning (A3).** Removing files inside one by hand can damage it. If this is wrong, the script walks into them like any other folder. If you name a library as FOLDER, it is scanned.
2. **Files that are only in iCloud are skipped, with a warning (A4).** Reading them would download them, possibly many GB. If this is wrong, the script reads them, so a run may download a lot and need a connection.
3. **All file types are compared, not only photos (A1).** You wrote "files", so identical PDFs would also be listed. If this is wrong, the build adds a list of photo and video extensions.

**How it was checked:** a separate read-only agent (type `Explore`) saw only the spec, not our conversation. It found no contradictions and nothing it would have to guess, so its check changed nothing.

After that check I made these edits myself, and the agent has not seen them:
- I cut repetition to shorten the spec.
- I marked two more of my own choices as assumptions: hard links (two names for one file on disk) count as one file, and FOLDER itself is always scanned.
- I changed the large-file memory test from 1 GB files to files over 500 MB.

Do you approve the spec, or would you like changes? Once you approve, I'll mark it approved and give you one line to start the build in a new session.

---

**User:**

Approved.

---

**Skill:**

The spec is now marked `Status: Approved (2026-12-25)`; nothing else in it changed. There are no open questions, so no step is blocked.

To start the build, open a new session in the project folder and paste this line:

`Read specs/dupes.md and build it in the order given under "Build order", checking each step before the next. Ask me before departing from the spec.`

The project is in a temporary folder that a restart or cleanup can clear. If you won't build it soon, copy `specs/dupes.md` somewhere permanent, keeping it in a folder named `specs` so the line above still works.
