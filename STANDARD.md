# Quality standard

Every template and module must satisfy the following before it is accepted into the library. A template with attractive screens but non-functional buttons does not meet this standard.

| Area | Expected standard |
|---|---|
| UI/UX | Consistent visual language, responsive layouts and thoughtful interactions. |
| Frontend | Type-safe components, reusable patterns and a maintainable structure. |
| Backend | Proper data modelling, validation and business logic. |
| Security | Authentication, permissions and secure data handling. |
| UX states | Loading, empty, error and success states for every view that fetches data. |
| Production | Environment configuration, logging and deployment documentation. |
| Testing | Tests for the important business workflows. |
| Documentation | Installation, configuration and customisation guides. |

## Compatibility

Each template documents the framework, database and authentication provider it supports. This information is recorded in the template's `template.json` and surfaced by `create-payload-template info <name>`.

## Scope of a template

Five excellent templates are preferred over fifty superficial ones. A new template should have a clear business use case, a coherent data model and a working core workflow before any secondary feature is added.
