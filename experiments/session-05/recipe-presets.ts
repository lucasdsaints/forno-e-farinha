type BaseRecipe = {
  doughUnits: number,
  individualDoughWeight: number,
  hydration: number,
  salt: number,
  yeast: number,
  oil?: number,
}

export type Recipe =
  | { method: 'standard', poolishFlourPercentage?: never } & BaseRecipe
  | { method: 'poolish', poolishFlourPercentage: number } & BaseRecipe

type ValidationReturn<T> =
  | { isValid: true, data: T }
  | { isValid: false, error: string }

function isValidNumber(value: unknown): value is number {
  if (
    typeof value === 'number' &&
    Number.isFinite(value)
  ) return true
  return false
}

function isInRange(value: number, min: number, max: number | null): boolean {
  if (
    value >= min &&
    (max === null || value <= max)
  ) return true
  return false
}

function isValidRecipe(value: unknown): value is Recipe {
  if (
    typeof value === 'object' && value !== null &&
    'doughUnits' in value && isValidNumber(value.doughUnits) && Number.isInteger(value.doughUnits) && isInRange(value.doughUnits, 1, null) &&
    'individualDoughWeight' in value && isValidNumber(value.individualDoughWeight) && value.individualDoughWeight > 0 &&
    'hydration' in value && isValidNumber(value.hydration) && value.hydration > 0 && value.hydration <= 100 &&
    'salt' in value && isValidNumber(value.salt) && isInRange(value.salt, 0, null) &&
    'yeast' in value && isValidNumber(value.yeast) && isInRange(value.yeast, 0, null) &&
    'method' in value && typeof value.method === 'string' && ['standard', 'poolish'].includes(value.method) &&
    (
      !('oil' in value) ||
      value.oil === undefined ||
      isValidNumber(value.oil) && isInRange(value.oil, 0, null)
    ) &&
    (
      (value.method === 'standard' && !('poolishFlourPercentage' in value)) ||
      (
        value.method === 'poolish' &&
        'poolishFlourPercentage' in value && isValidNumber(value.poolishFlourPercentage) &&
        value.poolishFlourPercentage > 0 && value.poolishFlourPercentage <= 100) &&
      value.poolishFlourPercentage <= value.hydration
    )
  ) {
    return true
  }

  return false
}

export function validateRecipe(value: unknown): ValidationReturn<Recipe> {
  if (isValidRecipe(value)) {
    return { isValid: true, data: value }
  }
  return { isValid: false, error: 'invalid recipe object' }
}
