# Backlog

One markdown file per ticket, named by a lowercase slug: `tooltip-text-slide.md`. The slug is the ticket's id, and it is unique across the whole backlog.

Related tickets can sit together in an **epic**: one directory directly under `backlog/`, such as `backlog/monorepo/`. Epics don't nest. An epic may have a `README.md` with its goal, decisions and findings, and it is not a ticket. Depending on a ticket never mentions its epic, so a ticket can move between directories. `pnpm check:backlog` lints every ticket, and the pre-commit hook runs it. Both come from the `backlog` tool in `tools/backlog`, which finds `backlog/` from any directory.

## Template

```md
---
title: Short imperative title
status: todo
priority: p1
type: feat
size: s
depends_on: [tooltip-handoff]
---

## Context

Why this matters, and which files to read first.

## Work required

What to change.

## Acceptance criteria

- [ ] A check that a command, a test or a reader can verify.

## Out of scope

What to leave alone.
```

| Field            | Values                                                | Notes                                         |
| ---------------- | ----------------------------------------------------- | --------------------------------------------- |
| `title`          | text                                                  |                                               |
| `status`         | `todo`, `in-progress`, `done`, `blocked`              |                                               |
| `priority`       | `p0` (urgent) to `p3` (someday)                       |                                               |
| `type`           | `feat`, `fix`, `refactor`, `docs`, `test`, `chore`    | Also the commit type                          |
| `size`           | `xs`, `s`, `m`                                        | One commit, one sitting. Too big? Split it.   |
| `depends_on`     | list of ticket slugs, optional                        | The ticket waits until all of them are `done` |
| `blocked_reason` | text, required when `status: blocked`, else forbidden |                                               |

The four headings are fixed and in this order. Acceptance criteria are checkboxes, and a `done` ticket has every box ticked.

## Working through the backlog

1. Run `pnpm backlog:next`. It prints the ticket to work on: one left `in-progress`, else the most urgent `todo` whose dependencies are `done` (ties go alphabetically by slug). It prints `none` when nothing is ready: stop there and report.
2. Set `status: in-progress`, then do the work in the ticket. If it sits in an epic, read the epic's `README.md` first. Read `Context`, and respect `Out of scope`.
3. Run `pnpm check`. Fix what fails.
4. Tick every acceptance criterion, set `status: done`, and commit the work and the ticket together: `type(scope): title (backlog/slug)`. The commit never skips hooks (`--no-verify`).
5. If you can't make the checks pass or a criterion can't be met, set `status: blocked` with a `blocked_reason`, commit that alone, and move on to the next ticket. Don't retry in circles.
6. Go back to step 1.

Don't edit other tickets, except to unblock a dependent by finishing its dependency.
