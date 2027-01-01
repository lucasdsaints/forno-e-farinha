# PRD — [Product or feature name]

## Context

Describe the problem and the people affected.

## Objective

Describe the intended outcome.

## Scope

### In scope

List the capabilities included in this release.

### Out of scope

List the capabilities excluded from this release.

## Business Rules

Assign each rule a unique identifier starting at BR-001. Group closely related conditions and outcomes when they form one coherent rule. Include obligations described in the user flows.

**BR-001** — [State the rule, its conditions and the required behavior.]

## User Flows

Describe the user actions and expected responses in order, including relevant alternatives. Refer to existing rules where useful. Keep this section and all sections other than Business Rules and Acceptance Criteria free of new identifier prefixes.

## Acceptance Criteria

Assign each criterion a unique identifier starting at AC-001. Cite all applicable rule IDs. A criterion may cover multiple rules, and a rule may be covered by multiple criteria.

**AC-001** (BR-001) — [Describe the conditions, action and observable outcome that demonstrate compliance.]

Use observable outcomes instead of repeating the rule verbatim. Keep related checks in one scenario, including any table of expected results. Avoid creating a separate criterion for each test case.

### Traceability conventions

Maintain independent BR and AC sequences within each PRD. Keep identifiers stable when reordering entries. Never reuse a removed identifier. Check for duplicate IDs, missing references and rules without acceptance coverage.
