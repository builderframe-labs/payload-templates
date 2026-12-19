# Payload Templates

Production-grade business application templates for Payload CMS and Next.js. Each template is installed as source code into your own project, so the code belongs to you from the first commit.

> Status: early development. The first template, a CRM focused on lead management, is in progress. The CLI package is published as a placeholder.

## Quick look

```bash
npx create-payload-template list
npx create-payload-template info crm
npx create-payload-template crm        # available once the CRM template ships
```

## What this project is

Most template collections offer attractive interfaces with little behind them. This project aims at reusable business software: a coherent data model, working permissions, real workflows, and an interface that meets a documented quality standard. The standard is described in [STANDARD.md](./STANDARD.md), and a template only enters the library when it satisfies it.

The installation model follows the approach popularised by shadcn/ui. The CLI copies source files into your project, and from that point you maintain and change them freely.

## Repository layout

| Path | Purpose |
|---|---|
| `packages/create-payload-template` | The CLI, published to npm as `create-payload-template` |
| `packages/registry` | Registry schema and the list of available templates |
| `templates/` | Complete applications, starting with `crm` |
| `modules/` | Reusable pieces such as authentication, data tables and notifications |
| `STANDARD.md` | Acceptance checklist for every template |
| `IDEAS.md` | Working list of ideas, grouped by area |

## Development

```bash
pnpm install
pnpm cli list
```

Node 18.17 or later is required.

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## License

MIT, copyright Builderframe Labs LLC. See [LICENSE](./LICENSE).

## Attribution

Payload, the Payload design, and related marks, designs, and logos are trademarks or registered trademarks of Payload CMS, Inc. in the U.S. and other countries.

This project is an independent community effort and is not affiliated with, sponsored by, or endorsed by Payload CMS, Inc.
