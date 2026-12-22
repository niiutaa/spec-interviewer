# dupes

Status: Approved (2026-12-22)
Date: 2026-12-22

## Summary
`dupes` is a read-only command-line script for one person on their own Mac. It lists files with identical contents in a folder, so that they can find duplicate photos before tidying up by hand.

## Success
Run on a photo folder, it lists every set of identical files, biggest waste first, and leaves the folder exactly as it was.

## Scope
**First version**
- `dupes FOLDER [--json]`
- pytest tests

**Out of scope**
- Deleting, moving or changing files
- Config file, progress bar
- Similar but not identical photos, such as resized or re-saved copies (idea)

## Main flows
### F1. Find duplicates
1. The user runs `dupes FOLDER`.
2. They see the groups of identical files, then a line with the totals.
3. They tidy up by hand, outside this tool.

## Requirements
### R1. It finds files with identical contents
- [ ] Given identical files in different subfolders and with different names, when it runs, then they are in one group.
- [ ] Given two files of the same size with different contents, then they are not grouped.
- [ ] Given a file whose size no other file has, then its contents are never read.
- [ ] Given files of any type, not only photos, then they are compared too (A1).

### R2. It ignores what does not count
- [ ] Given identical copies that are hidden (name starts with `.`), inside a hidden folder, symlinks, or empty, then they are not reported. Symlinked folders are not entered.
- [ ] Given a FOLDER that is itself hidden or a symlink, then it is still searched (A2).
- [ ] Given several hard links to one file, then they count as one file, shown by one of its paths (A3).

### R3. It prints a readable list
- [ ] Given duplicates, then each group is printed as absolute paths, one per line, with a blank line between groups and before the last line.
- [ ] Given several groups, then they are sorted by wasted bytes, largest first. Wasted bytes = size × (number of files in the group − 1).
- [ ] The last line gives the number of groups and the total wasted bytes, also when both are 0.

### R4. It prints JSON on request
- [ ] Given `--json`, then stdout is one JSON array of `{"size", "sha256", "paths"}` and nothing else, in the same order as R3. `size` is the bytes of one file, `sha256` is lowercase hex, `paths` are absolute.
- [ ] Given `--json` and no duplicates, then stdout is `[]`.

### R5. It reports the outcome by exit code
- [ ] 0 if there are no duplicates, 1 if there are some, including when warnings were printed.
- [ ] 2 for wrong usage, or if FOLDER does not exist, is not a folder or cannot be opened, with a message on stderr.
- [ ] An unexpected failure never exits with 0 or 1.

### R6. It changes nothing
- [ ] Given any run, then the names, contents and modification times of everything in FOLDER are the same before and after.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|
| A file or subfolder cannot be read, or disappears during the run | Warning with its path on stderr; the rest continues |
| A file is stored only in iCloud, not on this Mac | Not opened, so not downloaded; warning on stderr; the rest continues (A4) |
| FOLDER contains a Photos library (`.photoslibrary`) | Searched like any other folder (A5) |

## Constraints
- Python 3.11 or later, standard library only. pytest is needed only for the tests.
- 50,000 files using under 500 MB of memory at peak, whatever the size of the files.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | As requested: usage, matching by size then SHA-256, what is ignored, both output formats, sort order, warnings, exit codes, memory limit, read-only, Python standard library, pytest | To find duplicate photos before tidying up by hand |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | All file types are compared | The request says "files" | A filter on photo file types is added |
| A2 | The hidden and symlink rules do not apply to FOLDER itself | It was named on purpose | Such a FOLDER is refused |
| A3 | Hard links to one file are not duplicates | Deleting one frees no space | They are listed and counted as waste |
| A4 | Files stored only in iCloud are skipped with a warning | Reading them would download them and could fill the disk | They are downloaded and compared |
| A5 | Photos libraries are searched | The request ignores only hidden items, and copies outside the library are worth finding | `.photoslibrary` folders are skipped |
| A6 | It is one executable file, `dupes`, in the project folder; the user puts it on their PATH | Simplest for one person | Packaging or an install step is added |

## Build order
1. Arguments and exit code 2 (R5). Check: tests with no argument, a missing folder and a file as FOLDER.
2. Walking the folder, ignore rules and warnings (R2, edge cases). Check: tests on a temporary folder with hidden, symlinked, hard-linked, empty and unreadable items, and a simulated iCloud-only file.
3. Finding duplicates (R1). Check: tests for equal contents, equal size only, and unique sizes never opened.
4. Text output, JSON output and exit codes 0 and 1 (R3, R4, R5). Check: tests compare stdout, stderr and exit code.
5. Read-only and memory checks (R6, Constraints). Check: a test compares the folder before and after; a run on 50,000 generated files, all the same size, shows peak memory under 500 MB.
