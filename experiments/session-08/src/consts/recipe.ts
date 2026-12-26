import { RecipeConfigs } from "../types/recipe";

export const defaultRecipeConfig: Readonly<RecipeConfigs> = Object.freeze({
  qtdDough: 1,
  hydration: 70,
  weight: 255,
  salt: 2.5
})