<script setup>
import { ref } from 'vue'
import { usePlantStore } from '../stores/plantStore'
import PlantGrid from '../components/PlantGrid.vue'
import PlantForm from '../components/PlantForm.vue'

const store = usePlantStore()
const showForm = ref(false)

function save(plant) {
  store.addPlant(plant)
}
</script>

<template>
  <div class="plants_toolbar">
    <button class="button button_primary" @click="showForm = true">+ Pridať rastlinu</button>
  </div>

  <div class="plants_count">
    <strong>Počet rastlín : {{ store.plants.length }}</strong>
  </div>

  <PlantGrid v-if="store.plants.length" :plants="store.plants" />

  <PlantForm v-if="showForm" @close="showForm = false" @save="save" />
</template>
