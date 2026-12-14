# Agent guidelines

## Pull requests

- The PR title becomes the squash commit, which release-please reads:
  `type(scope): description`, with `!` after the scope for breaking changes.
- Write the description by filling in `.github/PULL_REQUEST_TEMPLATE.md`;
  delete sections that don't apply.
- With git-spice, don't use `--fill`: it appends the empty template below the
  commit message. Pass `--title` and `--body` with the filled-in template,
  or submit interactively.
