# Forno & Farinha

## Project Overview

The project is a pizza dough calculator of ingredients. The user must input some basic information about preparation method and amount of doughs he want to make and the app will calculate how much of each ingredient has to be used.
This is a personal study project and it has been built incrementally along the study sessions.

## Tech Stack

- Vue 3 — Frontend framework.
- TypeScript — Application development.
- Vite — Development server and build tool.
- Tailwind CSS — Styling.
- Vitest — Unit and component testing.
- pnpm — Package manager.

## Development Conventions

- Always use Conventional Commits for git commit messages

### Language Conventions

- Use English for code identifiers, file names and code comments.
- Use Brazilian Portuguese (pt-BR) for user-facing content.
- Use pt-BR locale conventions for number formatting.
- Follow the documentation language conventions defined in `docs/README.md`.

## Scope and Restrictions

- The main application structure will be defined when the Vue project is initialized. Update this document at that time.
- When facing a problem of permissions or some sort of environment, do not try to bypass by yourself or silence the error. Explain to the user what happened and which are the options and await for the user to choose how to proceed
- When identified that some business information needed for the progress of the task is missing, do not make assumptions and present the context for the user decide how to proceed
- Keep changes strictly within the scope of the requested task. Avoid unrelated changes.
- Always prefer a short and direct approach when communicating with the user, unless he asks for a more detailed explanation

### Experiments

The `experiments/` directory contains isolated learning exercises and is not part of the main application. Each study session has its own subfolder. Prompts may refer to these exercises as experiments, proofs of concept (POCs) or isolated exercises.

- Do not use experiments as a reference for architecture, dependencies, business rules or coding conventions.
- Do not inspect their contents unless explicitly requested or necessary to ensure their preservation and isolation.
- Do not modify existing experiments without explicit authorization.
- Keep experiments isolated from the main application's build, type checking and test discovery.
- Do not create or update product-level documentation for experiments unless explicitly requested.

## Verification

- Code changes that affect behavior must be covered by appropriate tests. (a test structure will be built soon)
- After each implementation, run the available checks and report their results, including any checks that could not be executed

## Documentation

- The documentation for the app is inside de `./docs` folder.
- For documentation at first load only the `./docs/README.md` file which works as an index and contains the knowledge about the structure of docs, how to use each of them and when to use.
