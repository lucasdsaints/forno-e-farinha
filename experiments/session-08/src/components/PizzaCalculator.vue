<template>
  <section>
    <h1>Configuração da receita</h1>

    <p>Prévia interativa do exercício</p>

    <hr>

    <RecipeForm
      :recipe-configs="recipeConfigs"
      @update="handleUpdate"
      @reset="resetForm"
    />

    <RecipeSummary :recipe-configs="recipeConfigs" />
  </section>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { RecipeConfigs } from '../types/recipe'
import { defaultRecipeConfig } from '../consts/recipe';
import RecipeSummary from './RecipeSummary.vue';
import RecipeForm from './RecipeForm.vue';

// ingredients
const recipeConfigs: RecipeConfigs = reactive({ ...defaultRecipeConfig })

function resetForm() {
  Object.assign(recipeConfigs, defaultRecipeConfig)
}

function handleUpdate(partial: Partial<RecipeConfigs>) {
  Object.assign(recipeConfigs, partial)
}

// persisting
watch(recipeConfigs, () => {
  localStorage.setItem('pizza-calculator-settings', JSON.stringify(recipeConfigs))
})
</script>

<style scoped>
section {
  padding: 16px;
  border: 1px solid #063806;
  border-radius: 8px;
}

h1 {
  margin: 0;
}

hr {
  margin: 16px 0;
}
</style>
