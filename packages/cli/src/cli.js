import { readFileSync } from "node:fs";

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);

// Placeholder registry. The real registry will live in packages/registry.
const templates = [
  { name: "crm", status: "in progress", summary: "Contacts, pipelines, activities, tasks and follow-ups." },
  { name: "ecommerce", status: "planned", summary: "Products, inventory, orders, customers and payments." },
  { name: "saas", status: "planned", summary: "Organisations, subscriptions, billing and usage." },
  { name: "project-management", status: "planned", summary: "Projects, tasks, teams, assignments and reporting." },
  { name: "booking", status: "planned", summary: "Appointments, availability, customers and reminders." },
];

const help = `create-payload-template v${pkg.version}

Production-grade business application templates for Payload CMS.
You own the code.

Usage:
  create-payload-template list            Show available templates
  create-payload-template info <name>     Show details for a template
  create-payload-template <name>          Install a template (not yet available)

Options:
  -h, --help       Show this message
  -v, --version    Show the version

This is an early placeholder release. Follow progress at
https://github.com/builderframe-labs/payload-templates
`;

export function run(args) {
  const [command, arg] = args;

  if (!command || command === "-h" || command === "--help" || command === "help") {
    console.log(help);
    return;
  }

  if (command === "-v" || command === "--version") {
    console.log(pkg.version);
    return;
  }

  if (command === "list") {
    console.log("Templates:\n");
    for (const t of templates) {
      console.log(`  ${t.name.padEnd(20)} ${t.status.padEnd(12)} ${t.summary}`);
    }
    console.log("");
    return;
  }

  if (command === "info") {
    const t = templates.find((x) => x.name === arg);
    if (!t) {
      console.error(`Unknown template: ${arg ?? "(none given)"}\nRun "create-payload-template list" to see the options.`);
      process.exitCode = 1;
      return;
    }
    console.log(`${t.name}\n  Status:  ${t.status}\n  Summary: ${t.summary}\n`);
    return;
  }

  const t = templates.find((x) => x.name === command);
  if (t) {
    console.error(
      `The "${t.name}" template is ${t.status} and cannot be installed yet.\n` +
        "Follow progress at https://github.com/builderframe-labs/payload-templates",
    );
    process.exitCode = 1;
    return;
  }

  console.error(`Unknown command or template: ${command}\n`);
  console.error(help);
  process.exitCode = 1;
}
