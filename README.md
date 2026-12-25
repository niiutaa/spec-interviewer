# spec-interviewer

A skill that turns a vague idea into a precise spec you can approve and hand to a new session to build. It asks only questions whose answers would change what gets built. It writes a spec; it never starts building.

Made for Claude Code, Claude, Codex and ChatGPT.

## Use

| Command | What it does |
|---|---|
| `/spec-interviewer <idea>` | Interviews you and writes `specs/<short-name>.md` |
| `/spec-interviewer <path to spec>` | Finds gaps in an existing spec and resolves them |
| `--quick` | At most 3 questions |
| `--deep` | At most 20 questions, for large or risky projects |

The default limit is 10 questions. It stops as soon as no question is worth asking, which can be at zero.

During the interview you can say "you decide" to accept the recommended option, or "enough" to stop and get the spec.

Current version: 1.1.0.

## What you get
- Questions with 2 to 4 options, each saying what would be built differently
- A spec with testable requirements and a build order
- Your decisions kept apart from the skill's assumptions
- Open questions, with who can answer them and what they block
- A check by a separate agent that has not seen the conversation
- After you approve, a one-line prompt that starts the build in a new session

## Install

You need a license first: see [License](#license).

**Claude Code**: copy `skills/spec-interviewer` to `~/.claude/skills/spec-interviewer`. Start it with `/spec-interviewer`.

**Codex**: copy the same folder to `~/.agents/skills/spec-interviewer`. Start it with `$spec-interviewer`.

**Claude**: download [spec-interviewer.zip](https://github.com/niiutaa/spec-interviewer/raw/main/spec-interviewer.zip) and upload it under Customize > Skills. Code execution must be turned on. Then ask for spec-interviewer by name.

**ChatGPT**: upload the same ZIP from the Skills page, or use the skill in the desktop app with `@spec-interviewer`. Which plans can use skills is decided by OpenAI.

In apps without separate agents, the skill checks the spec itself and tells you that this check is weaker. In apps without a project folder, you get the spec as a file or in chat.

## Tests

[tests/](tests/) holds ten interviews with the user played by the developer's AI assistant, each with its transcript and spec. See [tests/README.md](tests/README.md) for the results, what changed in each version, and what was not tested.

## License

All rights reserved. You may read the source here. Using it needs a paid license or written permission: see [LICENSE](LICENSE).
