# Agent guidelines

## GitHub Actions

`on-*` workflows are entry points: they decide when something runs, and hand the
work to `_*` workflows. Pull requests run their own copy, so they never get a
credential. Anything that needs one runs `main`'s copy.

When a job uses a credential, ask for a human review of any change, and:

- **Do** pass secrets by name, from an environment limited to `main`.
- **Do** treat artifacts and pull request text as untrusted input.
- **Don't** install packages, restore a cache or run a pull request's code.
- **Don't** use `pull_request_target` or `secrets: inherit`.

In every job, grant the fewest permissions and pin actions to a commit SHA. If you
rename one, update the required checks in branch protection.

## Tests

`pnpm turbo check:site` loads every page of the built docs in a browser, and
snapshots each page's size. When a change is meant to grow or shrink pages, run
`pnpm turbo check:site -- -u` and commit the snapshot.

## Pull requests

- The PR title becomes the squash commit, which release-please reads:
  `type(scope): description`, with `!` after the scope for breaking changes.
- Write the description by filling in `.github/PULL_REQUEST_TEMPLATE.md`;
  delete sections that don't apply.
- Leave the `visual-regression` markers in the description alone. CI writes changed
  example screenshots between them, and the `visual-regression:accept` label accepts
  them.
- Accepting screenshots adds a commit to the branch, so pull before you carry on.
- With git-spice, don't use `--fill`: it appends the empty template below the
  commit message. Pass `--title` and `--body` with the filled-in template,
  or submit interactively.
