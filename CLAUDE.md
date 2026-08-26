@AGENTS.md

# Project instructions

## Git rules

- **Never mention Claude, Claude Code, or any AI assistant** anywhere in Git-related content: commit messages, branch names, tags, pull request titles and bodies, issue and PR comments, release notes.
- This includes trailers (`Co-Authored-By`), footers (`Generated with Claude Code`), links to claude.com, and emoji markers such as 🤖.

## Commit rules

- **Always commit automatically.**.
- **Conventional Commit format**: `type(scope): Description`
  - The `scope` is optional: `type: Description`.
  - The **first letter of the description must be uppercase**.
- **Single-line message, in English.** No commit body.
- **Sign off** the commit with `-s`.
- **Do not add a `Co-Authored-By` trailer.**

Example:

```
git commit -s -m "feat(auth): Add access-control endpoint"
```
