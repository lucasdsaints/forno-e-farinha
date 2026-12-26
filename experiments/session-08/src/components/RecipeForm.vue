<template>
  <form @submit.prevent>
    <div>
      <strong>Quantidade de massas</strong>

      <div class="qtd-control">
        <button type="button" @click="decrementQtd" :disabled="recipeConfigs.qtdDough <= 1">-</button>
        <strong>{{ recipeConfigs.qtdDough }}</strong>
        <button type="button" @click="incrementQtd">+</button>
      </div>
    </div>
    
    <div :class="{ 'invalid-field': invalidFields.includes('weight') }">
      <label for="doughWeight">Peso por massa(g)</label>
      <input
        :value="invalidFields.includes('weight') ? '' : recipeConfigs.weight"
        type="number"
        step="any"
        name="doughWeight"
        id="doughWeight"
        min="1"
        @input="handleConfigInput($event, 'weight')"
      >
    </div>
    
    <div :class="{ 'invalid-field': invalidFields.includes('hydration') }">
      <label for="hydrationRatio">Hidratação(%)</label>
      <input
        :value="invalidFields.includes('hydration') ? '' : recipeConfigs.hydration"
        type="number"
        step="any"
        name="hydrationRatio"
        id="hydrationRatio"
        min="1"
        @input="handleConfigInput($event, 'hydration')"
      >
    </div>
    
    <div :class="{ 'invalid-field': invalidFields.includes('salt') }">
      <label for="saltRatio">Sal(%)</label>
      <input
        :value="invalidFields.includes('salt') ? '' : recipeConfigs.salt"
        type="number"
        step="any"
        name="saltRatio"
        id="saltRatio"
        min="1"
        @input="handleConfigInput($event, 'salt')"
      >
    </div>

    <button class="reset-button" type="button" @click="handleReset">
      Restaurar configuração inicial
    </button>

    <span v-if="invalidFields.length" class="error-message">Formulário inválido!</span>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RecipeConfigs } from '../types/recipe';

const emit = defineEmits<{
  update: [value: Partial<RecipeConfigs>],
  reset: []
}>()

const { recipeConfigs } = defineProps<{
  recipeConfigs: Readonly<RecipeConfigs>
}>()

const invalidFields = ref<Array<keyof RecipeConfigs>>([])

function incrementQtd() {
  emit('update', { qtdDough: recipeConfigs.qtdDough + 1 })
}

function decrementQtd() {
  if (recipeConfigs.qtdDough > 1) {
    emit('update', { qtdDough: recipeConfigs.qtdDough - 1 })
  }
}

function handleConfigInput(event: Event, key: keyof Omit<RecipeConfigs, 'qtdDough'>) {
  if (!(event.target instanceof HTMLInputElement)) return

  const target = event.target
  const value = target.valueAsNumber

  if (
    !Number.isFinite(value) ||
    value <= 1 ||
    (['salt', 'hydration'].includes(key) && value > 100)
  ) {
    if (!invalidFields.value.includes(key)) {
      invalidFields.value.push(key)
    }
    return
  }

  invalidFields.value = invalidFields.value.filter(field => field !== key)
  emit('update', { [key]: value })
}

function test(i: any, j: any) {
  i[j] = 10
}

function handleReset() {
  // invalidFields.value = []
  // emit('reset')
  test(recipeConfigs, 'hydration')
}
</script>

<style scoped>
form > div {
  margin-top: 8px;
  display: flex;
  align-items: center;
  max-width: 400px;
  justify-content: space-between;
}

.qtd-control {
  display: flex;
  align-items: center;
}

.qtd-control strong {
  margin: 0 16px;
}

button.reset-button {
  margin-top: 16px;
}

.error-message {
  color: #f05353;
  margin-left: 16px;
}

.invalid-field {
  color: #f05353;
}

.invalid-field input {
  border-color: #f05353;
}
</style>
