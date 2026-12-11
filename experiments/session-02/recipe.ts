interface RecipeIngredients {
  flour: number,
  hydration: number,
  saltPercentage: number,
  yeastPercentage: number,
  oilPercentage?: number
}

type RecipePortions = {
  flour: number,
  water: number,
  salt: number,
  yeast: number,
  oil: number
}

function calculateIngredients(ingredients: RecipeIngredients): RecipePortions {
  const { flour, hydration, saltPercentage, oilPercentage, yeastPercentage } = ingredients;
  const oil = oilPercentage ?? 0;
  return ({
    flour: flour,
    water: flour * (hydration / 100),
    salt: flour * (saltPercentage / 100),
    yeast: flour * (yeastPercentage / 100),
    oil: flour * (oil / 100),
  })
}

// tests

// Recipe A — Without olive oil
// 500 g of flour, 70% hydration, 2.5% salt, and 0.25% yeast.
const recipeA = calculateIngredients({
  flour: 500,
  hydration: 70,
  saltPercentage: 2.5,
  yeastPercentage: 0.25,
})

console.log("Recipe A — Without olive oil", recipeA)

// Recipe B — With olive oil
// 500 g of flour, 66% hydration, 2% salt, 0.2% yeast, and 2% olive oil.
const recipeB = calculateIngredients({
  flour: 500,
  hydration: 66,
  saltPercentage: 2,
  yeastPercentage: 0.2,
  oilPercentage: 2,
})

console.log("Recipe B — With olive oil", recipeB)
