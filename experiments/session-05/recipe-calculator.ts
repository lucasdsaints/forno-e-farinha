import type { Recipe } from './recipe-presets.ts'

interface BaseIngredients {
  totalDoughWeight: number,
  flour: number,
  water: number,
  salt: number,
  oil: number,
  yeast: number
}

type PoolishIngredientStep = Pick<BaseIngredients, 'flour' | 'water' | 'totalDoughWeight' | 'yeast'>
type FinalMixIngredientStep = Omit<BaseIngredients, 'yeast'>

type Ingredients =
  | { method: 'standard' } & BaseIngredients
  | {
    method: 'poolish',
    poolishStep: PoolishIngredientStep,
    finalMixStep: FinalMixIngredientStep
  } & BaseIngredients

function calculateRecipe(recipe: Recipe): Ingredients {
  const { method, doughUnits, individualDoughWeight, hydration, salt, yeast, oil = 0 } = recipe
  const totalDoughWeight = doughUnits * individualDoughWeight
  const hydrationRatio = hydration / 100
  const saltRatio = salt / 100
  const yeastRatio = yeast / 100
  const oilRatio = oil / 100
  const totalFlourWeight = totalDoughWeight / (1 + hydrationRatio + saltRatio + yeastRatio + oilRatio)
  const totalWaterWeight = totalFlourWeight * hydrationRatio
  const saltWeight = totalFlourWeight * saltRatio
  const yeastWeight = totalFlourWeight * yeastRatio
  const oilWeight = totalFlourWeight * oilRatio

  const baseIngredients: BaseIngredients = {
    totalDoughWeight,
    flour: totalFlourWeight,
    oil: oilWeight,
    salt: saltWeight,
    water: totalWaterWeight,
    yeast: yeastWeight
  }

  let ingredients: Ingredients
  if (method === 'poolish') {
    const poolishFlour = baseIngredients.flour * (recipe.poolishFlourPercentage / 100)
    const poolishWater = poolishFlour
    const poolishWeight = poolishFlour + poolishWater + baseIngredients.yeast
    const poolishStep: PoolishIngredientStep = {
      flour: poolishFlour,
      water: poolishWater,
      totalDoughWeight: poolishWeight,
      yeast: baseIngredients.yeast
    }
    const finalMixStep: FinalMixIngredientStep = {
      flour: baseIngredients.flour - poolishFlour,
      water: baseIngredients.water - poolishWater,
      oil: baseIngredients.oil,
      salt: baseIngredients.salt,
      totalDoughWeight: baseIngredients.totalDoughWeight - poolishWeight
    }

    ingredients = {
      method: 'poolish',
      ...baseIngredients,
      poolishStep,
      finalMixStep
    }
  } else {
    ingredients = { ...baseIngredients, method }
  }

  return ingredients;
}
