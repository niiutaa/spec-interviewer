# dupes

Status: Approved (2026-12-25)
Date: 2026-12-25

## Summary
`dupes` is a command-line script for one person on their own Mac. It lists files with identical contents under a folder, so that they can tidy up duplicate photos by hand. It only reports; it never deletes, moves or changes anything.

## Success
Every set of identical files it examined appears once, with the set wasting the most space first.

## Scope
**First version**
- `dupes FOLDER [--json]`, with pytest tests.

**Out of scope**
- Deleting or moving files; config file; progress bar.
- Photos that look alike but differ in bytes, such as resized, re-exported or edited copies (idea).
- Limiting the search to photo file types (idea).

## Requirements
### R1. It finds files with identical contents
- [ ] Files with the same bytes, in any subfolder and under any name, form one group. Sizes are compared first, then SHA-256.
- [ ] Files of the same size with different bytes are not grouped.
- [ ] Files of every type are compared, not only photos (A1).

### R2. It skips what should not be compared
- [ ] Hidden files, everything inside hidden folders, symlinks (to files or folders) and empty files never appear in the output. Hidden means the name starts with a dot or Finder hides the item (A2).
- [ ] A Photos library (`.photoslibrary`) inside FOLDER is not entered, and one warning on stderr names it (A3).
- [ ] A file that is only in iCloud is not downloaded or compared, and a warning on stderr names it (A4).
- [ ] These rules apply to what is inside FOLDER. FOLDER itself is always scanned, even if it is hidden, a symlink or a Photos library (A9).

### R3. Text output
- [ ] Each group is printed as absolute paths, one per line, with a blank line between groups.
- [ ] Groups are sorted by wasted space, largest first. Wasted space is file size × (number of copies − 1) (A5).
- [ ] The last line gives the number of groups and the total wasted bytes. With no duplicates it is the only line, and both are 0.

### R4. JSON output
- [ ] With `--json`, stdout is one JSON array of `{"size", "sha256", "paths"}` in the same order as R3, and nothing else. `size` is the bytes of one copy.
- [ ] With no duplicates it prints `[]`.

### R5. Exit codes
- [ ] 0 if there are no duplicates, 1 if there are some. Warnings do not change this.
- [ ] 2, with a message on stderr, for wrong usage, or if FOLDER does not exist, is not a folder or cannot be opened (A6).
- [ ] Any other error that stops the run also gives 2, never 1 (A6).

### R6. It changes nothing
- [ ] After a run, the names, contents and modification times in FOLDER are unchanged, and no file has been added.

### R7. Memory
- [ ] A run over 50,000 files, including two identical files larger than 500 MB, peaks below 500 MB, measured with `/usr/bin/time -l`.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| A file or subfolder cannot be read, or disappears during the run | Warning with its path on stderr; the run continues without it |
| Two paths are the same file on disk (hard links) | Counted as one file and listed once, because removing one frees nothing (A8) |

## Constraints
macOS; Python 3.11 or later, standard library only; pytest for the tests only.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: command and options, exact matching by size then SHA-256, what is ignored, both outputs and their order, warnings, exit codes, memory limit, pytest, read-only | To find duplicate photos before tidying up by hand |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | All file types are compared | The request says "files" | Add a list of photo and video extensions |
| A2 | "Hidden" includes items Finder hides without a leading dot | You tidy up by hand and would not see them | Check only for the leading dot |
| A3 | Photos libraries inside FOLDER are skipped | Removing files inside one by hand can damage it | Walk into them like any folder |
| A4 | iCloud-only files are skipped | Reading them would download them, possibly many GB | Read them; runs may download a lot and need a connection |
| A5 | Wasted space is based on file sizes | macOS copies often share disk space, and the standard library cannot measure that | The real space freed can be lower than reported; measuring it needs another tool |
| A6 | A FOLDER that exists but cannot be used, or a crash, gives 2 | 0 or 1 would look like a real result | Change the exit code |
| A7 | It is one executable file named `dupes` in the project folder, which you put on your PATH. An older Python gives a clear message and exit code 2 | The Python that comes with Apple's developer tools can be older than 3.11 | Add packaging for `pipx` |
| A8 | Hard links are not duplicates of each other | They waste no space | List every path |
| A9 | FOLDER itself is exempt from the skip rules | You named it on purpose | Refuse it with exit code 2 |

## Build order
1. Walk and skip rules (R2, R6, A9). Check: tests with one item of each skipped kind; simulate the iCloud state.
2. Grouping and unreadable files (R1, edge cases, A8). Check: tests with equal, same-size, hard-linked and unreadable files.
3. Text and JSON output (R3, R4). Check: tests compare stdout for several groups and for none.
4. Command, exit codes and Python version (R5, A7). Check: tests run `dupes` as a separate process.
5. Memory (R7). Check: generate the files in a temporary folder and measure the peak.
