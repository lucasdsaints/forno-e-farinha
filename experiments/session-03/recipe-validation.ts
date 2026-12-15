type RecipeConfig =
  | { method: 'direct', hydration: number }
  | { method: 'poolish', hydration: number, poolishPercentage: number };

function isValidPercentageAmount(value: unknown, isLimitedIn100 = false) {
  return typeof value === 'number' &&
    Number.isFinite(value) &&
    value > 0 &&
    (!isLimitedIn100 || value <= 100);
}

function isRecipeConfig(value: unknown): value is RecipeConfig {
  if (typeof value !== 'object' || value === null) return false;
  if (
    'hydration' in value && isValidPercentageAmount(value.hydration) &&
    'method' in value &&
    (
      (value.method === 'direct' && !('poolishPercentage' in value)) ||
      (value.method === 'poolish' && 'poolishPercentage' in value && isValidPercentageAmount(value.poolishPercentage, true))
    )
  ) return true;
  return false;
}

type RecipeValidationResult =
  | { isValid: true, data: RecipeConfig }
  | { isValid: false, error: 'Invalid Recipe' }

function validateRecipe(value: unknown): RecipeValidationResult {
  if (isRecipeConfig(value)) return { isValid: true, data: value }
  return { isValid: false, error: 'Invalid Recipe' };
}

// Test logs
const recipeExamples: unknown[] = [
  { method: 'direct', hydration: 70 },
  { method: 'poolish', hydration: 70, poolishPercentage: 30 },
  { method: 'poolish', hydration: 70 },
  { method: 'direct', hydration: '70' },
  { method: 'direct', hydration: 70, poolishPercentage: 30 },
  { method: 'biga', hydration: 70 },
  { method: 'direct', hydration: NaN },
  { method: 'direct', hydration: Infinity },
  { method: 'poolish', hydration: 70, poolishPercentage: 110 },
  null,
  undefined,
  {},
  { method: 'direct', hydration: 0 },
  { method: 'direct', hydration: -10 },
  { method: 'direct', hydration: 110 },
  { method: 'poolish', hydration: 70, poolishPercentage: 0 },
  { method: 'poolish', hydration: 70, poolishPercentage: -10 },
  { method: 'poolish', hydration: 70, poolishPercentage: 100 },
];

for (const input of recipeExamples) {
  const result = validateRecipe(input);

  if (result.isValid) {
    console.log('valid', result.data);
  } else {
    console.log('invalid');
  }
}
