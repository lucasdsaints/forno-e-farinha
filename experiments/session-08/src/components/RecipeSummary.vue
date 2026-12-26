<template>
  <div class="summary">
    <strong>Configuração atual</strong>
    <ul>
      <li>{{ qtdDough }} massas de {{ weight }}g</li>
      <li>Hidratação: {{ hydration }}%</li>
      <li>Sal: {{ salt }}%</li>
      <hr>
      <li>Peso total da massa final: {{ totalDoughWeight.toFixed(2) }}g</li>
      <li>Farinha: {{ totalFlourWeight.toFixed(2) }}g</li>
      <li>Água: {{ totalWaterWeight.toFixed(2) }}g</li>
      <li>Sal: {{ totalSaltWeight.toFixed(2) }}g</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, toRefs } from 'vue';
import { RecipeConfigs } from '../types/recipe';

type SummaryProps = {
  recipeConfigs: RecipeConfigs
}

const { recipeConfigs } = defineProps<SummaryProps>()
const { hydration, qtdDough, salt, weight } = toRefs(recipeConfigs)

// derived values
const totalDoughWeight = computed(() => {
  return qtdDough.value * weight.value
})
const totalFlourWeight = computed(() => {
  return totalDoughWeight.value / (1 + (hydration.value + salt.value) / 100)
})
const totalWaterWeight = computed(() => {
  return totalFlourWeight.value * (hydration.value / 100)
})
const totalSaltWeight = computed(() => {
  return totalFlourWeight.value * (salt.value / 100)
})

</script>

<style>
.summary {
  margin-top: 16px;
  margin-bottom: 16px;
  background-color: #063806;
  color: whitesmoke;
  padding: 12px;
  border-radius: 8px;
}
</style>
