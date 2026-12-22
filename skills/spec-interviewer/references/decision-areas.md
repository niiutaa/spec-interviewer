# Decision areas

A checklist for finding undecided points, not a list of questions. Most points end as defaults. Ask only what passes step 3 of the skill.

## All projects
- **Users and problem**: who uses it, what they do today, what is wrong with that
- **Main flow**: what starts it, each step, what counts as finished
- **Scope**: the smallest version that is useful; what is explicitly out
- **Data**: what is stored, where, for how long, who can delete it
- **Accounts, permissions, privacy**: who can see and change what; personal data; children
- **Integrations**: external services, who holds the accounts, cost, limits
- **Failures and edge cases**: partial success, duplicates, empty, offline, two people at once
- **Platform, performance, scale**: devices, number of users, amount of data
- **Look and feel**: existing brand, examples the user likes, languages, accessibility
- **Constraints**: budget, deadline, required technology, who maintains it

## Web or mobile app
Often worth asking:
- Is it for one group or many separate groups? (decides whether data is kept apart per group)
- Who can join: open sign-up, invitation, or no accounts?
- Does it replace a tool people use now, or sit beside it?
- Does money change hands inside it?

Usually a default: sign-in method, web before app stores, notification channel, page layout, hosting.

## API
Often worth asking:
- Who calls it: your own apps, partners, or the public? (decides keys, limits, versions)
- Must existing callers keep working unchanged?
- When a request is sent twice, must it act only once?
- Is the answer needed at once, or can work finish later?

Usually a default: error format, paging, naming, version scheme. Follow existing endpoints.

## Command-line tool
Often worth asking:
- Is it run by a person or by other programs? (decides prompts, output format, exit codes)
- Does it change or delete things, and must that be previewed or undone?
- Which systems must it run on, and how do people install it?

Usually a default: flag names, colours, help text, config location.

## Script or automation
Often worth asking:
- Is it run once or repeatedly? On whose machine, and started by what?
- What does the real input look like? Ask for a sample.
- If it stops halfway, should it resume, start again or undo?
- Who must know when it fails?

Usually a default: language, logging, file names.

## Game
Often worth asking:
- What does the player do most of the time, and what makes it fun?
- Alone, same screen, or online? (online changes almost everything)
- What ends a session: win, lose, score, or never?
- Which device and controls?

Usually a default: engine, art placeholders, sound, difficulty numbers, saving.

## Change to existing code
Find in the code first: stack, conventions, similar features, data models, permissions, tests, deployment. Never ask about these.

Often worth asking:
- What should happen to existing data and users?
- Must current behaviour stay for some people?
- If the code has two competing patterns, which one is the future?
- If the request contradicts what the code does now, which is right?

Usually a default: names, file placement, test style. Follow the nearest similar feature.
