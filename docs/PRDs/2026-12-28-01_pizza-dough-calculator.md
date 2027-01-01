
# PRD — Pizza Dough Calculator

## Context

Preparing pizza dough requires calculating ingredient quantities according to the desired number and weight of dough balls, while also following preparation steps and fermentation guidelines.

Forno & Farinha aims to simplify this process by providing a calculator and a preparation guide based on a predefined pizza dough recipe.

## Objective

Allow users to calculate ingredient quantities and obtain preparation instructions by providing the desired quantity and individual weight of dough balls.

The application must prioritize usability on mobile devices.

## Scope

### In scope

- Ingredient calculation based on a predefined direct fermentation recipe.
- Input of dough ball quantity and individual weight.
- Compensation for estimated dough losses during preparation.
- Presentation of calculated ingredient quantities.
- A step-by-step preparation guide with suggested durations.
- Input validation.
- Persistence and restoration of the last successfully calculated configuration.
- Indication of outdated results and cancellation of pending changes.

### Out of scope

- Customization of ingredient percentages, fermentation durations, and loss compensation.
- Creation, naming, and storage of multiple recipes.
- Pre-fermentation methods.
- Preparation scheduling, timers, reminders, and interactive checklists.
- Cross-device synchronization.

## Business Rules

### Input parameters

| Parameter | Minimum | Maximum | Default |
|---|---:|---:|---:|
| Dough ball quantity | 1 | 20 | 1 |
| Individual dough ball weight (g) | 100 | 400 | 270 |

**BR-001** — Both parameters must be integers. The table defines the inclusive limits and defaults for each parameter.

**BR-002** — The application must identify invalid fields and disable calculation while any input is invalid, including empty fields.

### Standard recipe

**BR-003** — The standard recipe uses the following fixed parameters.

| Parameter | Value |
|---|---|
| Hydration | 70% |
| Salt | 2.5% |
| Dry yeast | 0.35% |
| Olive oil | 0% |
| Total fermentation duration | 24–26 hours |
| Loss compensation | 2% |

Ingredient percentages are relative to the flour weight. All recipe parameters are fixed and cannot be modified by the user.

### Loss compensation

**BR-004** — A fixed compensation of 2% must be added to the target dough weight before calculating ingredient quantities.

The compensation represents estimated dough losses during manual preparation and does not guarantee the exact final usable weight.

### Calculation

Consider the following variables:

- Q: dough ball quantity.
- W: individual dough ball weight.
- T: target dough weight.
- M: total dough weight, including loss compensation.
- C: loss compensation percentage.
- F: flour weight.
- H: hydration percentage.
- S: salt percentage.
- Y: yeast percentage.
- O: olive oil percentage.

**BR-005** — Use the following formulas to calculate the target and total dough weights and the ingredient quantities. All percentage variables are represented as percentage points (e.g., 70% is represented as 70).

**Target dough weight:**

$$
T = Q \times W
$$

**Total dough weight:**

$$
M = T \times \left(1 + \frac{C}{100}\right)
$$

**Flour:**

$$
F = \frac{M}{1 + \frac{H + S + Y + O}{100}}
$$

**Water:**

$$
Water = F \times \frac{H}{100}
$$

**Salt:**

$$
Salt = F \times \frac{S}{100}
$$

**Yeast:**

$$
Yeast = F \times \frac{Y}{100}
$$

### Rounding and presentation

**BR-006** — Intermediate calculations must preserve their precision. Use unrounded values in all subsequent calculations.

**BR-007** — Round calculated values only for presentation, using the decimal places below.

| Value | Decimal places |
|---|---:|
| Flour | 1 |
| Water | 1 |
| Salt | 2 |
| Yeast | 2 |
| Total dough weight | 1 |

Rounded ingredient quantities may not add up exactly to the displayed total dough weight.

### Result information

**BR-008** — The calculation result must present:

- Quantity and individual weight of the dough balls used in the calculation.
- Total dough weight, including loss compensation, as the primary weight information.
- Target dough weight.
- Loss compensation percentage.
- Calculated ingredient quantities in grams.
- Preparation instructions.

Individual ingredient percentages do not need to be displayed.

### Preparation guide

**BR-009** — Present the following eight preparation steps in order, including their instructions and suggested durations.

#### 1. Mixing

- Dissolve the dry yeast in the water.
- Add the flour and salt.
- Mix manually until all ingredients are incorporated, without kneading.

#### 2. Initial rest

- Keep the bulk dough covered for 1 hour.

#### 3. Folding and resting

- Perform a single sequence of four gentle folds.
- Keep the bulk dough covered for an additional 1 to 3 hours before dividing it.

#### 4. Dividing and shaping

- Divide the dough into portions according to the desired individual weight.
- Gently shape each portion into a dough ball.
- Store each dough ball in an individual covered container.

#### 5. Cold fermentation

- Refrigerate the dough balls.
- Consider a total fermentation duration of 24 to 26 hours, starting from the initial mixing.

#### 6. Removing from refrigeration

- Evaluate dough growth, visible bubbles, and relaxation.
- Remove sufficiently developed dough balls from refrigeration 40 to 60 minutes before use.
- Remove them earlier if additional development is necessary.

#### 7. Stretching and topping

- Stretch the dough manually, moving gas from the center toward the edges.
- Add sauce and toppings.

#### 8. Baking

- Launch the pizza with the baking stone at 390–400 °C.
- Rotate the pizza after 60–90 seconds.
- Bake for approximately 2 minutes and 30 seconds to 3 minutes.

**BR-010** — All durations are guidelines. Dough development must take precedence over strict adherence to suggested timings.

**BR-011** — The total fermentation duration includes the entire period from initial mixing to baking, not exclusively the refrigeration period.

### Calculation and result management

**BR-012** — Calculation requires an explicit user request with valid inputs. A successful calculation displays the result and preparation guide for the submitted parameters and replaces any previous result.

**BR-013** — The user can edit either or both parameters. The previous result remains visible and readable, even when an input is invalid. Indicate that the result is outdated whenever the form values differ from those used for the displayed calculation. Remove the indication when the values match again.

**BR-014** — The user can cancel pending changes. Cancellation restores the parameters of the displayed calculation and clears the outdated-result indication without recalculating or modifying persisted values.

### Persistence

**BR-015** — Save only the quantity and individual weight from the last successful calculation for restoration in the same browser. Editing the form without a successful calculation leaves the saved parameters intact.

**BR-016** — On opening the application, populate the form with the saved parameters if available, or the defaults otherwise. The user must select Calculate to access the result and preparation guide, including after reopening the application.

### Mobile usability

**BR-017** — Form controls, validation feedback, results and preparation instructions must remain readable and usable on mobile screens. At the minimum reference viewport of 320 × 568 CSS px, the user must be able to calculate a recipe, edit the parameters and consult the result and preparation guide without horizontal scrolling. Vertical scrolling is allowed for the guide. The application must not disable browser zoom. When users increase text size or zoom, vertical scrolling is permitted. All content and functionality must remain accessible without clipping or overlapping.

**BR-018** — On mobile screens, main text must be at least 16 CSS px and ingredient quantities at least 20 CSS px. Interactive controls must have touch targets of at least 44 × 44 CSS px.

**BR-019** — After a successful calculation, automatically bring the ingredients into view. At the reference viewport with default system text scaling and 100% browser zoom, flour, water, salt and yeast must be visible simultaneously, each with its name, quantity and unit, without further interaction, scrolling or zooming. All other result information remains required and may be viewed separately.

## User Flows

### Initial access

1. The user opens the application.
2. The form restores the last successfully calculated configuration, if available.
3. Otherwise, the form uses the default values.
4. The result and preparation guide remain hidden until the user selects Calculate and the calculation succeeds.

### Calculating a recipe

1. The user provides the desired quantity and individual dough ball weight.
2. The application validates the inputs.
3. The user requests a calculation.
4. The application displays the calculated result and preparation guide.
5. The successfully calculated configuration is saved for future restoration.

### Editing an existing calculation

1. The user modifies one or both form values.
2. The previous result remains visible and readable.
3. The application indicates that the displayed result does not correspond to the current form values.
4. The user may request a new calculation or cancel the pending changes.

### Cancelling changes

1. The user selects the cancellation action.
2. The application restores the form values associated with the displayed calculation.
3. The outdated-result indication is removed.
4. No new calculation is performed and no persisted values are modified.

### Invalid input

- Invalid fields must be clearly identified.
- The calculation action must remain disabled while any input is invalid.
- If a previous calculation exists, its result remains visible.

## Acceptance Criteria

### Input validation

- **AC-001** (BR-001) — Calculate is enabled for valid combinations of quantity and weight, including both endpoints of each range.
- **AC-002** (BR-001, BR-002, BR-013) — An empty, fractional or out-of-range input is clearly identified and disables Calculate. Any previous result stays visible and readable.

### Calculation accuracy

**AC-003** (BR-003, BR-004, BR-005, BR-006, BR-007, BR-008) — For a configuration of 2 dough balls weighing 270 g each, the following values must be presented:

| Value | Expected result |
|---|---:|
| Target dough weight | 540 g |
| Loss compensation | 2% |
| Total dough weight | 550.8 g |
| Flour | 318.7 g |
| Water | 223.1 g |
| Salt | 7.97 g |
| Dry yeast | 1.12 g |

- **AC-004** (BR-003, BR-004, BR-005, BR-006, BR-007) — Across all valid input combinations, displayed values match the formulas evaluated with the fixed recipe and loss compensation at full intermediate precision, rounded to the specified decimal places. The user cannot change the recipe parameters.

### Result management

- **AC-005** (BR-008, BR-012) — After Calculate succeeds, the result identifies the submitted quantity and individual weight. It emphasizes the total dough weight including compensation and also shows the target weight, compensation percentage, ingredient quantities in grams and preparation instructions.
- **AC-006** (BR-012, BR-013) — Editing either or both inputs leaves the previous result readable without triggering a calculation. The outdated-result indication appears when the values differ and disappears when the user manually restores the calculated values.
- **AC-007** (BR-013, BR-014) — Cancelling pending changes restores the displayed calculation's parameters and clears the outdated-result indication. The calculation is not repeated and the saved parameters remain unchanged.
- **AC-008** (BR-012, BR-013, BR-015) — Successfully calculating with new parameters replaces the previous result, clears the outdated-result indication and saves the new parameters.

### Persistence

- **AC-009** (BR-001, BR-016) — On first access without saved parameters, the form shows the defaults. The result and guide appear only after a successful calculation.
- **AC-010** (BR-015, BR-016) — Reopening the application in the same browser restores only the last successfully calculated quantity and weight, even if the user subsequently edited the form without another successful calculation. The result and guide remain unavailable until the user selects Calculate again and the calculation succeeds.

### Preparation guide

- **AC-011** (BR-008, BR-009) — The result includes all eight steps in the specified order, with the instructions and suggested durations for each applicable step.
- **AC-012** (BR-003, BR-010, BR-011) — The guide presents durations as guidelines, gives dough development priority and distinguishes the 24–26 hours from initial mixing to baking from the time spent in refrigeration.

### Mobile usability

- **AC-013** (BR-013, BR-017) — Form controls, validation feedback, results and preparation instructions remain readable and usable on mobile screens. At 320 × 568 CSS px, the user can calculate, consult all result information, scroll vertically through the guide and edit the parameters without horizontal scrolling. The user can increase browser zoom. With increased text size or zoom, the user can reach all content and operate all controls, using vertical scrolling if needed, without clipping or overlapping.
- **AC-014** (BR-018) — On mobile screens, measured text sizes are at least 16 CSS px for main text and 20 CSS px for ingredient quantities. Each interactive control has a touch area of at least 44 × 44 CSS px.
- **AC-015** (BR-008, BR-019) — At 320 × 568 CSS px with default system text scaling and 100% browser zoom, immediately after a successful calculation, the visible area contains all four ingredient names (flour, water, salt and yeast), their quantities and units at the same time, without further interaction, scrolling or zooming.
