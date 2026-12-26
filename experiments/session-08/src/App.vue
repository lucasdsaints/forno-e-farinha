<script setup lang="ts">
import PizzaCalculator from './components/PizzaCalculator.vue'
</script>

<template>
  <PizzaCalculator />
</template>

<style>
body {
  background-color: #edf0ef;
  color: #063806;
  font-family: sans-serif;
}

button {
  border: 1px solid #063806;
  padding: 8px 16px;
  color: #063806;
  background-color: transparent;
  border-radius: 8px;
  cursor: pointer;
}

button[disabled] {
  cursor: not-allowed;
  filter: grayscale(1);
  border-style: dashed;
}
</style>