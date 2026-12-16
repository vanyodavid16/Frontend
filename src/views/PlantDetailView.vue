<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlantStore } from '../stores/plantStore'
import { parseDateKey } from '../utils/date'
import PlantForm from '../components/PlantForm.vue'
import EmptyState from '../components/EmptyState.vue'

const route = useRoute()
const router = useRouter()
const plantStore = usePlantStore()
const showForm = ref(false)

const plant = computed(() => plantStore.plants.find(item => item.id === Number(route.params.id)))

function formatDate(value) {
  if (!value) return 'Zatiaľ neznáme'
  return parseDateKey(value).toLocaleDateString('sk-SK', { day: 'numeric', month: 'long', year: 'numeric' })
}

function savePlant(updates) {
  if (plant.value) plantStore.updatePlant(plant.value.id, updates)
}

function removePlant() {
  if (!plant.value) return
  if (!confirm('Odstrániť rastlinu zo zbierky?')) return

  plantStore.removePlant(plant.value.id)
  router.push('/plants')
}
</script>

<template>
  <div v-if="plant" class="plant_detail_page">
    <RouterLink to="/plants" class="detail_back_link">← Späť </RouterLink>

    <section class="plant_detail_card">
      <img :src="plant.image" :alt="plant.name">
      <div class="plant_detail_info">
        <span>ZÁKLADNÉ INFORMÁCIE</span>
        <h2>{{ plant.name }}</h2>
        <p>{{ plant.notes }}</p>

        <div class="plant_detail_actions">
          <button class="button button_secondary" @click="showForm = true">Upraviť údaje</button>
          <button class="button button_danger" @click="removePlant">Odstrániť</button>
        </div>
      </div>

      <div class="plant_detail_facts">
        <div>
          <small>POSLEDNÉ ZALIEVANIE</small>
          <strong>{{ formatDate(plant.lastWatered) }}</strong>
        </div>
        <div>
          <small>ZALIEVANIE</small>
          <strong>Každých {{ plant.wateringFrequency }} dní</strong>
        </div>
        <div>
          <small>POSLEDNÉ HNOJENIE</small>
          <strong>{{ formatDate(plant.lastFertilized) }}</strong>
        </div>
        <div>
          <small>HNOJENIE</small>
          <strong>Každých {{ plant.fertilizingFrequency }} dní</strong>
        </div>
        <div>
          <small>OSVETLENIE</small>
          <strong>{{ plant.light }}</strong>
        </div>
      </div>
    </section>

    <PlantForm v-if="showForm" :plant="plant" @close="showForm = false" @save="savePlant" />
  </div>

  <EmptyState
    v-else
    title="Rastlina sa nenašla"
    button-text="Naspäť"
    to="/plants"
  />
</template>
