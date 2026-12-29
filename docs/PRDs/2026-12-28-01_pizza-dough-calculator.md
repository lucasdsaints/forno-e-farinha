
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

Both parameters must be integers.

### Standard recipe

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

A fixed compensation of 2% must be added to the target dough weight before calculating ingredient quantities.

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

All percentage variables are represented as percentage points (e.g., 70% is represented as 70).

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

Rounding must only occur when presenting calculated values. Intermediate calculations must preserve their precision.

| Value | Decimal places |
|---|---:|
| Flour | 1 |
| Water | 1 |
| Salt | 2 |
| Yeast | 2 |
| Total dough weight | 1 |

Rounded ingredient quantities may not add up exactly to the displayed total dough weight.

### Result information

The calculation result must present:

- Quantity and individual weight of the dough balls used in the calculation.
- Total dough weight, including loss compensation, as the primary weight information.
- Target dough weight.
- Loss compensation percentage.
- Calculated ingredient quantities in grams.
- Preparation instructions.

Individual ingredient percentages do not need to be displayed.

### Preparation guide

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

All durations are guidelines. Dough development must take precedence over strict adherence to suggested timings.

The total fermentation duration includes the entire period from initial mixing to baking, not exclusively the refrigeration period.

## User Flows

### Initial access

1. The user opens the application.
2. The form restores the last successfully calculated configuration, if available.
3. Otherwise, the form uses the default values.
4. No calculation result is displayed initially.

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

- Only integer quantities from 1 to 20 are accepted.
- Only integer individual weights from 100 to 400 grams are accepted.
- Empty fields, fractional values, and values outside the permitted ranges prevent calculation.
- Invalid inputs are clearly indicated to the user.

### Calculation accuracy

For a configuration of 2 dough balls weighing 270 g each, the following values must be presented:

| Value | Expected result |
|---|---:|
| Target dough weight | 540 g |
| Loss compensation | 2% |
| Total dough weight | 550.8 g |
| Flour | 318.7 g |
| Water | 223.1 g |
| Salt | 7.97 g |
| Dry yeast | 1.12 g |

The application must correctly apply the predefined ingredient percentages and loss compensation across all valid input combinations.

### Result management

- No result is displayed before the first calculation.
- Changing form values does not automatically perform a calculation.
- A previously calculated result identifies the configuration used to produce it.
- Pending changes are clearly indicated when the form values differ from the displayed calculation.
- Restoring the calculated values manually removes the outdated-result indication.
- Cancelling pending changes restores the previously calculated values.
- Successfully calculating new values replaces the previous result.

### Persistence

- The last successfully calculated configuration is restored on subsequent access using the same browser.
- Editing form values without performing a successful calculation does not change the persisted configuration.
- Default values are used when no previous configuration is available.

### Preparation guide

- The result includes all eight preparation steps in the correct order.
- Preparation durations are presented as guidelines rather than mandatory timings.
- The guide correctly distinguishes total fermentation duration from cold fermentation duration.

### Mobile usability

- The user can complete the calculation and consult the results and preparation guide on a mobile device.
- Form controls, validation feedback, results, and preparation instructions remain readable and usable on mobile screens.
