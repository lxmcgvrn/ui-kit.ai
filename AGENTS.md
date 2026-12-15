# Agent guidelines

## Pull requests

- The PR title becomes the squash commit, which release-please reads:
  `type(scope): description`, with `!` after the scope for breaking changes.
- Write the description by filling in `.github/PULL_REQUEST_TEMPLATE.md`;
  delete sections that don't apply.
- With git-spice, don't use `--fill`: it appends the empty template below the
  commit message. Pass `--title` and `--body` with the filled-in template,
  or submit interactively.

## GitHub Actions

Workflows marked `SENSITIVE` hold a credential. A mistake there can leak a
token or publish a bad release, so ask for a human review of any change.

- A job either runs the repository's code and packages, or holds a credential.
  Never both. Wrangler is the one exception, in `_publish-docs.yml`.
- Only `on-main.yml` may pass on secrets. Pass each one by name, never with
  `secrets: inherit`. Keep each secret in a GitHub
  environment limited to `main`, never in the repository's own secrets.
- Never use `pull_request_target`, and never give a pull request's code a
  secret or write access.
- In a sensitive job, don't restore a cache, run `pnpm install` or use
  `.github/actions/setup`. If a tool must be installed, pin its exact version
  and set `npm_config_ignore_scripts` and `npm_config_min_release_age` on the
  step, even though `.npmrc` sets them too.
- Treat artifacts from other jobs as data. Never run anything from them.
- Start each workflow with `permissions: {}` and give each job only what it
  needs.
- Pin actions to a full commit SHA, with the version in a comment.
- Pass titles, branch names and other pull request text to scripts through
  `env`, never `${{ }}` inside `run`.
- Branch protection requires the pull request checks by name. If you rename,
  add or remove a job, ask for the required checks to be updated too.
