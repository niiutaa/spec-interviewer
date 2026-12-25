# Spec format

Include only sections that apply, in this order.

## Length
The user has to read all of it before approving. Aim for under 900 words for a script or small tool, 1,300 for a change to existing code, 1,800 for an app, and 2,300 for an app that handles payments or several kinds of user. Go over only if a requirement would be lost, never to cover details that any competent builder would settle well.
- State each fact once. Do not repeat a requirement under Main flows, Edge cases or Constraints.
- Main flows give the order of events in one line per step. The rules belong in the requirements.
- Write 1 to 4 criteria per requirement. Leave out "Given" when the situation is obvious.
- An assumption earns its row only if the user might object to it. Leave the rest to the builder.
- Do not list exact wording, tie-breaking or field limits unless the user or an existing program depends on them.
- What the original request already stated goes into one Decisions row, "As requested", not one row per item.

## Writing rules
- No vague words such as "fast", "easy", "modern", "secure", "intuitive" or "robust" without a measurable meaning. Not "loads fast" but "the list appears within 2 seconds on a 4G phone".
- Describe behaviour, not implementation, unless the user chose the technology or the existing code requires it.
- Decisions holds only what the user said or confirmed. Everything you chose goes in Assumptions, including accepted "you decide" defaults and technology you picked.
- Add no features the user did not ask for. List worthwhile ideas under Out of scope.
- An assumption fills a gap in what was asked; it never adds a feature. If the requested thing works without it (search, suggestions, export, statistics), it belongs under Out of scope as an idea.
- A number you invented is an assumption. Mark it with its number, such as "(A3)", wherever it is used.
- Each acceptance criterion is something a person or a test can check with a yes or no.

## Template

```markdown
# <Name>

Status: Draft
Date: YYYY-MM-DD

## Summary
What it is, who it is for, and why. 2 to 4 sentences.

## Success
How we will know it works: observable results.

## Scope
**First version**
- ...

**Out of scope**
- ... (say "idea" if the user never raised it)

## Main flows
### F1. <Name>
1. The <user> ...
2. They see ...

## Requirements
### R1. <Behaviour in one sentence>
- [ ] (Given <situation>,) when <action>, then <result>.

## Data and integrations
| Data | Contents | Kept where | Kept for how long |
|---|---|---|---|

External services: what each is used for, and what happens if it is unavailable.

## Edge cases and failures
| Situation | Expected behaviour |
|---|---|

## Constraints
Technology, performance, privacy, budget, deadline.

## Decisions
| # | Decision | Why |
|---|---|---|
| D1 | What the user chose | Their reason; leave empty if none |

## Assumptions
| # | Assumption | Why this default | If it is wrong |
|---|---|---|---|
| A1 | ... | ... | What changes in the build |

## Open questions
| # | Question | Who can answer | What it blocks | Until then |
|---|---|---|---|---|

## Build order
1. <Small step> (R1). Check: <how to see that it works by itself>
```

## Before saving
- Every requirement appears in the build order, and every step has a check.
- Every flow is covered by requirements.
- Every assumption is labelled as one.
- Every requirement traces to the request, an answer, or something the request cannot work without. Move the rest to Out of scope.
- No secrets or personal data.
- The word count is within the length for its type, or the extra words carry requirements.
