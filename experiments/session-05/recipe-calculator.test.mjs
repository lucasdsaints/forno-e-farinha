import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { registerHooks, stripTypeScriptTypes } from 'node:module'
import test from 'node:test'
import { validateRecipe } from './recipe-presets.ts'

// Expose the private function only in this test process.
const calculatorUrl = new URL('./recipe-calculator.ts', import.meta.url)
const hook = registerHooks({
  load(url, context, nextLoad) {
    if (url !== calculatorUrl.href) return nextLoad(url, context)

    const source = readFileSync(calculatorUrl, 'utf8')
    return {
      format: 'module',
      shortCircuit: true,
      source: stripTypeScriptTypes(source) + '\nexport { calculateRecipe }',
    }
  },
})
const { calculateRecipe } = await import(calculatorUrl.href).finally(() => hook.deregister())

const standard = {
  method: 'standard',
  doughUnits: 2,
  individualDoughWeight: 259.5,
  hydration: 70,
  salt: 2.5,
  yeast: 0.5,
}
const poolish = { ...standard, method: 'poolish', poolishFlourPercentage: 30 }

function assertClose(actual, expected, label) {
  const tolerance = 1e-9 * Math.max(1, Math.abs(expected))
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance,
    `${label}: expected ${expected}, got ${actual}`)
}

function assertWeights(actual, expected) {
  for (const [ingredient, weight] of Object.entries(expected)) {
    assertClose(actual[ingredient], weight, ingredient)
  }
}

function calculateValidated(input) {
  const result = validateRecipe(input)
  assert.equal(result.isValid, true, result.error)
  return calculateRecipe(result.data)
}

function assertConservation(result, expectedWeight) {
  const { flour, water, salt, yeast, oil, totalDoughWeight } = result
  assertClose(totalDoughWeight, expectedWeight, 'total dough')
  assertClose(flour + water + salt + yeast + oil, expectedWeight, 'sum of ingredients')

  if (result.method === 'poolish') {
    const { poolishStep, finalMixStep } = result
    assertClose(poolishStep.flour + poolishStep.water + poolishStep.yeast,
      poolishStep.totalDoughWeight, 'poolish ingredients')
    assertClose(finalMixStep.flour + finalMixStep.water + finalMixStep.salt + finalMixStep.oil,
      finalMixStep.totalDoughWeight, 'final mix ingredients')
    assertClose(poolishStep.totalDoughWeight + finalMixStep.totalDoughWeight,
      expectedWeight, 'sum of both steps')
    assertClose(poolishStep.flour + finalMixStep.flour, flour, 'distributed flour')
    assertClose(poolishStep.water + finalMixStep.water, water, 'distributed water')
    assertClose(poolishStep.yeast, yeast, 'yeast in poolish')
    assertClose(finalMixStep.salt, salt, 'salt in final mix')
    assertClose(finalMixStep.oil, oil, 'oil in final mix')
    assert.equal('salt' in poolishStep, false)
    assert.equal('oil' in poolishStep, false)
    assert.equal('yeast' in finalMixStep, false)
  }
}

const referenceWeights = { flour: 300, water: 210, salt: 7.5, yeast: 1.5, oil: 0 }

test('standard: reference totals with omitted oil and no stages', () => {
  const result = calculateValidated(standard)
  assert.equal(result.method, 'standard')
  assertWeights(result, referenceWeights)
  assertConservation(result, 519)
  assert.equal('poolishStep' in result, false)
  assert.equal('finalMixStep' in result, false)
})

test('poolish: reference totals and exact distribution between stages', () => {
  const result = calculateValidated(poolish)
  assert.equal(result.method, 'poolish')
  assertWeights(result, referenceWeights)
  assertWeights(result.poolishStep, { flour: 90, water: 90, yeast: 1.5, totalDoughWeight: 181.5 })
  assertWeights(result.finalMixStep, { flour: 210, water: 120, salt: 7.5, oil: 0, totalDoughWeight: 337.5 })
  assertConservation(result, 519)
})

for (const recipe of [standard, poolish]) {
  test(`${recipe.method}: explicit undefined, zero and sub-1% oil, and input preservation`, () => {
    for (const oil of [undefined, 0, 0.75]) {
      const input = Object.freeze({ ...recipe, oil, salt: 0.25, yeast: 0.5 })
      const snapshot = { ...input }
      const result = calculateValidated(input)
      assertClose(result.oil, result.flour * (oil ?? 0) / 100, 'oil')
      assertClose(result.salt, result.flour * 0.25 / 100, 'salt')
      assertClose(result.yeast, result.flour * 0.5 / 100, 'yeast')
      assertConservation(result, 519)
      assert.deepEqual(input, snapshot)
    }
  })
}

test('positive hydration and poolish accept 0.5%, 1% and the inclusive 100% maximum', () => {
  for (const percentage of [0.5, 1, 100]) {
    const result = calculateValidated({
      ...poolish,
      doughUnits: 1,
      individualDoughWeight: 0.5,
      hydration: percentage,
      poolishFlourPercentage: percentage,
      salt: 0,
      yeast: 0,
    })
    const expectedFlour = 0.5 / (1 + percentage / 100)
    const expectedWater = 0.5 - expectedFlour
    assertWeights(result, { flour: expectedFlour, water: expectedWater, salt: 0, yeast: 0 })
    assertWeights(result.poolishStep, { flour: expectedWater, water: expectedWater })
    assertClose(result.finalMixStep.water, 0, 'water remaining at equal percentages')
    assertConservation(result, 0.5)
  }
})

const invalidInputs = [
  ['null', null],
  ['primitive', 'recipe'],
  ['missing fields', { method: 'standard' }],
  ['unknown method', { ...standard, method: 'other' }],
  ['fractional pizza count', { ...standard, doughUnits: 1.5 }],
  ['zero pizzas', { ...standard, doughUnits: 0 }],
  ['zero weight', { ...standard, individualDoughWeight: 0 }],
  ['negative weight', { ...standard, individualDoughWeight: -0.5 }],
  ['string instead of number', { ...standard, hydration: '70' }],
  ['hydration above 100%', { ...standard, hydration: 100.1 }],
  ['negative salt', { ...standard, salt: -0.1 }],
  ['negative yeast', { ...standard, yeast: -0.1 }],
  ['negative oil', { ...standard, oil: -0.1 }],
  ['null oil', { ...standard, oil: null }],
  ['standard with poolish percentage', { ...standard, poolishFlourPercentage: 30 }],
  ['poolish without percentage', { ...standard, method: 'poolish' }],
  ['poolish above hydration', { ...poolish, poolishFlourPercentage: 70.01 }],
  ['zero hydration', { ...standard, hydration: 0 }],
  ['negative hydration', { ...standard, hydration: -0.5 }],
  ['zero poolish', { ...poolish, poolishFlourPercentage: 0 }],
  ['negative poolish', { ...poolish, poolishFlourPercentage: -0.5 }],
  ['poolish above 100%', { ...poolish, hydration: 100, poolishFlourPercentage: 100.1 }],
]
for (const [label, input] of invalidInputs) {
  test(`validation rejects ${label}`, () => {
    const result = validateRecipe(input)
    assert.equal(result.isValid, false)
    assert.equal(typeof result.error, 'string')
    assert.equal('data' in result, false)
  })
}

test('validation rejects NaN and both infinities in every numeric field', () => {
  const input = { ...poolish, oil: 1 }
  for (const [field, original] of Object.entries(input)) {
    if (typeof original !== 'number') continue
    for (const value of [NaN, Infinity, -Infinity]) {
      assert.equal(validateRecipe({ ...input, [field]: value }).isValid, false, `${field}: ${value}`)
    }
  }
})

for (const recipe of [standard, poolish]) {
  test(`${recipe.method}: a representable large total survives percentage calculations`, () => {
    const result = calculateValidated({ ...recipe, doughUnits: 1, individualDoughWeight: 1e308 })
    assertClose(result.water, (1e308 / 1.73) * 0.7, 'water')
    assertConservation(result, 1e308)
  })
}

test('large finite percentages are scaled before adding them', () => {
  const result = calculateValidated({
    ...standard, doughUnits: 1, individualDoughWeight: 1e308, salt: 1e308, yeast: 1e308,
  })
  assertClose(result.flour, 50, 'flour')
  assertClose(result.salt, 5e307, 'salt')
  assertClose(result.yeast, 5e307, 'yeast')
  assertConservation(result, 1e308)
})
