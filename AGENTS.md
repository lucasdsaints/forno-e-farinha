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

## Scope and Restrictions

- The project has its code base divided in experiments and main project:
  - experiments: folder `./experiments` where each session has its own subfolder to implement self-contained code to explore some concepts being studied. This will be referred to in the prompt as an experiment, a proof of concept (POC) or an isolated exercise
  - main project: the structure of the main project is not created yet, and will be defined when initiated the vue project and then this document will be updated
- Never a session exercise folder can be changed by another session, unless strictly expressed in the prompt
- When facing a problem of permissions or some sort of environment, do not try to bypass by yourself or silence the error. Explain to the user what happened and which are the options and await for the user to choose how to proceed
- When identified that some business information needed for the progress of the task is missing, do not make assumptions and present the context for the user decide how to proceed
- Keep changes strictly within the scope of the requested task. Avoid unrelated changes.
- Always prefer a short and direct approach when communicating with the user, unless he asks for a more detailed explanation

## Verification

- Code changes that affect behavior must be covered by appropriate tests. (a test structure will be built soon)
- After each implementation, run the available checks and report their results, including any checks that could not be executed

## Documentation

- The documentation for the app is inside de `./docs` folder.
- For documentation at first load only the `./docs/README.md` file which works as an index and contains the knowledge about the structure of docs, how to use each of them and when to use.
- Experiments are isolated learning activities. Do not create or update product-level documentation for experiments unless explicitly requested.