<script setup>
import { computed } from 'vue'
import { usePlantStore } from '../stores/plantStore'
import { parseDateKey, todayISO } from '../utils/date'

const plantStore = usePlantStore()
const today = new Date()
today.setHours(0, 0, 0, 0)

const CARE_TYPES = [
  { field: 'lastWatered', frequency: 'wateringFrequency', label: 'Zalievanie', action: 'Zaliať' },
  { field: 'lastFertilized', frequency: 'fertilizingFrequency', label: 'Hnojenie', action: 'Pohnojiť' },
]

function nextCareDate(lastDone, frequency) {
  if (!lastDone) return null
  const date = parseDateKey(lastDone)
  date.setDate(date.getDate() + Math.max(1, Number(frequency) || 1))
  return date
}

const careTasks = computed(() => {
  const tasks = []
  for (const plant of plantStore.plants) {
    for (const care of CARE_TYPES) {
      const date = nextCareDate(plant[care.field], plant[care.frequency])
      if (date && date <= today) {
        tasks.push({ plant, field: care.field, label: care.label, action: care.action, date })
      }
    }
  }
  return tasks.sort((a, b) => a.date - b.date)
})

function markCare(task) {
  plantStore.updatePlant(task.plant.id, { [task.field]: todayISO() })
}

function formatDate(date) {
  return date.toLocaleDateString('sk-SK', { day: 'numeric', month: 'long' })
}
</script>

<template>
  <p class="page_intro">
    {{ careTasks.length ? 'Rastliny o ktoré sa dnes musí postarať' : 'Dnes sa o rastliny starať nemusíš' }}
  </p>

  <ul v-if="careTasks.length" class="task_list">
    <li v-for="task in careTasks" :key="`${task.plant.id}-${task.field}`">
      <strong>{{ formatDate(task.date) }}</strong>
      <span class="task_type">{{ task.label }}</span>
      <span class="task_plant">{{ task.plant.name }}</span>
      <button class="button button_secondary" @click="markCare(task)">{{ task.action }}</button>
    </li>
  </ul>
</template>
