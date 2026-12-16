<script setup>
import PlantCard from './PlantCard.vue'

defineProps(['plants'])
</script>

<template>
  <div class="plant_grid">
    <PlantCard v-for="plant in plants" :key="plant.id" :plant="plant" />
  </div>
</template>
