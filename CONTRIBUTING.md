# Contributing

Thank you for considering a contribution.

## Before opening a pull request

1. Open an issue that describes the template, module or change, so the scope can be agreed first.
2. Read [STANDARD.md](./STANDARD.md). A template is reviewed against that checklist.
3. Keep changes focused. A pull request should address one concern.

## Local setup

```bash
pnpm install
pnpm cli list
```

## Adding a template

Copy `templates/_template` to `templates/<name>`, complete its `template.json`, and add an entry to `packages/registry/registry.json`.

## Commit messages

Short, imperative summaries are preferred, for example `Add CRM contact model`.
