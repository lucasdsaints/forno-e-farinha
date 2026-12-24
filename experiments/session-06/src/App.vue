<script lang="ts">
import { computed, defineComponent, reactive, ref, watch, watchEffect } from 'vue'

export default defineComponent({
  setup() {
    // qtd
    const doughQtd = ref(1)
    function incrementQtd() {
      doughQtd.value++
    }
    function decrementQtd() {
      if (doughQtd.value > 1) {
        doughQtd.value--
      }
    }
    
    // ingredients
    const defaultIngredientsConfig = {
      hydration: 70,
      weight: 255,
      salt: 2.5
    }
    const ingredients = reactive({ ...defaultIngredientsConfig })
    function resetForm() {
      doughQtd.value = 1
      Object.assign(ingredients, defaultIngredientsConfig)
    }

    // derived values
    const totalDoughWeight = computed(() => {
      return doughQtd.value * ingredients.weight
    })
    const totalFlourWeight = computed(() => {
      return totalDoughWeight.value / (1 + (ingredients.hydration + ingredients.salt) / 100)
    })
    const totalWaterWeight = computed(() => {
      return totalFlourWeight.value * (ingredients.hydration / 100)
    })
    const totalSaltWeight = computed(() => {
      return totalFlourWeight.value * (ingredients.salt / 100)
    })

    // persisting
    watch([doughQtd, ingredients], ([qtdNewValue, ingredientsNewValue]) => {
      localStorage.setItem('pizza-calculator-settings', JSON.stringify({ doughQtd: qtdNewValue, ingredients: ingredientsNewValue }))
    })

    watchEffect((...rest) => {
      console.log(rest)
      console.log(totalDoughWeight.value)
    })

    return {
      doughQtd,
      ingredients,
      totalDoughWeight,
      totalFlourWeight,
      totalWaterWeight,
      totalSaltWeight,
      incrementQtd,
      decrementQtd,
      resetForm
    }
  },
})
</script>

<template>
  <section class="recipe-form">
    <h1>Configuração da receita</h1>

    <p>Prévia interativa do exercício</p>

    <hr>

    <form @submit.prevent>
      <div>
        <strong>Quantidade de massas</strong>

        <div class="recipe-form__qtd-control">
          <button @click="decrementQtd">-</button>
          <strong>{{ doughQtd }}</strong>
          <button @click="incrementQtd">+</button>
        </div>
      </div>
      
      <div>
        <label for="doughWeight">Peso por massa(g)</label>
        <input v-model.number="ingredients.weight" type="number" step="any" name="doughWeight" id="doughWeight" min="0">
      </div>
      
      <div>
        <label for="hydrationRatio">Hidratação(%)</label>
        <input v-model.number="ingredients.hydration" type="number" step="any" name="hydrationRatio" id="hydrationRatio" min="0">
      </div>
      
      <div>
        <label for="saltRatio">Sal(%)</label>
        <input v-model.number="ingredients.salt" type="number" step="any" name="saltRatio" id="saltRatio" min="0">
      </div>
    </form>

    <div class="recipe-form__resume">
      <strong>Configuração atual</strong>
      <ul>
        <li>{{ doughQtd }} massas de {{ ingredients.weight }}g</li>
        <li>Hidratação: {{ ingredients.hydration }}%</li>
        <li>Sal: {{ ingredients.salt }}%</li>
        <hr>
        <li>Peso total da massa final: {{ totalDoughWeight.toFixed(2) }}g</li>
        <li>Farinha: {{ totalFlourWeight.toFixed(2) }}g</li>
        <li>Água: {{ totalWaterWeight.toFixed(2) }}g</li>
        <li>Sal: {{ totalSaltWeight.toFixed(2) }}g</li>
      </ul>
    </div>

    <button class="recipe-form__reset-btn" @click="resetForm">
      Restaurar configuração inicial
    </button>
  </section>
</template>

<style>
body {
  background-color: #edf0ef;
  color: #063806;
}

h1 {
  margin: 0;
}

hr {
  margin: 16px 0;
}

form > div {
  margin-top: 8px;
  display: flex;
  align-items: center;
  max-width: 400px;
  justify-content: space-between;
}

.recipe-form {
  padding: 16px;
  border: 1px solid #063806;
  border-radius: 8px;
}

.recipe-form__qtd-control {
  display: flex;
  align-items: center;
}

.recipe-form__qtd-control strong {
  margin: 0 16px;
}

.recipe-form__resume {
  margin-top: 16px;
  margin-bottom: 16px;
  background-color: #063806;
  color: whitesmoke;
  padding: 12px;
  border-radius: 8px;
}

.recipe-form__reset-btn,
.recipe-form__qtd-control button {
  border: 1px solid #063806;
  padding: 8px 16px;
  color: #063806;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
}
</style>
