<script setup>
import { computed } from 'vue'
import { usePlantStore } from '../stores/plantStore'
import PlantGrid from '../components/PlantGrid.vue'
import EmptyState from '../components/EmptyState.vue'

const plants = usePlantStore()
const preview = computed(() => plants.plants.slice(0, 3))
</script>

<template>
  <section class="dashboard_welcome">
    <div>
      <h2>Vitaj v Plant Care</h2>
      <p>Prehľad o svojich rastlinách</p>
      <RouterLink to="/plants" class="button button_primary">Moje rastliny</RouterLink>
    </div>
  </section>

  <section class="dashboard_section">
    <div class="dashboard_section_header">
      <h2>Moje rastliny</h2>
      <RouterLink to="/plants" class="text_link">Zobraziť všetky</RouterLink>
    </div>
    <PlantGrid v-if="preview.length" :plants="preview" />
    <EmptyState
      v-else
      title="Zatiaľ nemáš žiadne rastliny."
      button-text="Pridať rastlinu"
      to="/plants"
    />
  </section>
</template>
