# Project Documentation

## Language

All technical documentation, including implementation plans and architectural decisions, must be written in English. This requirement also applies to PRDs.

## Documentation Structure

Docs folder structure follows:

```
/docs
|-ADRs
|-domain
|-templates
|-plans
|-PRDs
```

### Purpose of each folder
- ADRs: stands for architecture decision records; each file contains a decision taken and the reason behind it in a concise summary
- Domain: the behavior of the app, explanation for its modules, pages, components and formulas
- Templates: the templates for each type of document
- Plans: here is located the plans produced from a PRD, this is a technical document and specifies:
  - Which files will be changed
  - The tests that has to be created or modified
  - Rules that have to be assured
  - Cautions that was identified during the creating of this plan and must be observed
  - The tasks to be done including their order and if they can be done concurrently by multiple agents
- PRDs: stands for product requirement documents; each file contains motivation for a feature, the scope for what will be implemented, out of scope items, measurement of success and if needed, the use cases. This is a non technical documenta and not defines how the feature will be implemented

### Naming files

- The template files follows the name of its type, e.g.: `adr.md` and `domain.md`

- For the remaining types file, name must contain two parts separated by `_`:
  - first, the date when the document was produced in the format `yyyy-mm-dd` concatenated with a number representing the order of document created for that day starting with 01. e.g.: `yyyy-mm-dd-01`. The order number is independent for each type/folder of document
  - second, a brief description meaning the theme for that document, it has to be clear about what to expect from the content inside the file. the text must be written in kebab-case

  valid example of name: `2026-12-27-01_save-recipe-config-as-favorite.md`

## Context Loading

The files in the children folders must be loaded progressively and only when the current task needs that information. The decision if the file is relevant or not must be decided based on the goal of the folder and the theme of file name.

## Documentation Maintenance

- Modify templates only with the user`s approval
- Use the appropriate template for each type of document, if no template is provided in `/templates` folder or neither has another file of the same type to use as example, produce the document as you judge best
- Implementation plans may be deleted after the implementation has been verified, with the user's approval.
- Completed PRDs must be preserved unless the user explicitly authorizes changes.
- Accepted ADRs must be preserved. Subsequent decisions should be recorded in new ADRs.
- The domain files are a living documentation of the app. Each functionality has its own file. Update them every time a relevant business rule changes
- If when creating a document, its folder yet not exists, create that folder
- Completed PRDs are historical references and must not be treated as current requirements. Consult them only when historical context is relevant.
