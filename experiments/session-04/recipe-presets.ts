interface RecipePreset {
  id: string
  name: string
  hydration: number
  salt: number
  yeast: number
  poolishPercentage?: number
}

type CreatePreset = Omit<RecipePreset, 'id'>

type UpdatePreset = Partial<CreatePreset> & Pick<RecipePreset, 'id'>

type PresetSummary = Pick<RecipePreset, 'id' | 'name'>

type Result<TData, TError> =
  | { status: 'success', data: TData }
  | { status: 'error', error: TError }

function findById<T extends { id: TKey }, TKey>(id: T['id'], list: T[]): Result<T, string> {
  const data = list.find(item => item.id === id);
  if (data) {
    return {
      status: 'success',
      data
    }
  }
  return {
    status: 'error',
    error: 'Item not found'
  }
}

const users = [
  { id: '1', name: 'Lucas', active: true }
]

const result = findById('1', users)

if (result.status === 'success') {
  console.log(`${result.data.name}: ${result.data.active ? 'active' : 'inactive'}`)
} else {
  console.log(`Error: ${result.error}`)
}