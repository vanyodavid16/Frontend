<script setup>
import { computed, ref } from 'vue'
import { usePlantStore } from '../stores/plantStore'
import { parseDateKey, toDateKey } from '../utils/date'

const plantStore = usePlantStore()
const month = ref(new Date())

const monthLabel = computed(() => month.value.toLocaleDateString('sk-SK', {
  month: 'long',
  year: 'numeric',
}))

function isDue(lastDone, frequency, day) {
  if (!lastDone) return false
  const interval = Math.max(1, Number(frequency) || 1)
  const last = parseDateKey(lastDone)
  const diff = Math.round((day - last) / 86400000)
  return diff >= interval && diff % interval === 0
}

const monthTasks = computed(() => {
  const year = month.value.getFullYear()
  const monthIndex = month.value.getMonth()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const tasks = []

  for (let d = 1; d <= daysInMonth; d++) {
    const day = new Date(year, monthIndex, d)

    for (const plant of plantStore.plants) {
      if (isDue(plant.lastWatered, plant.wateringFrequency, day)) {
        tasks.push({ date: toDateKey(day), type: 'Zalievanie', plant: plant.name })
      }
      if (isDue(plant.lastFertilized, plant.fertilizingFrequency, day)) {
        tasks.push({ date: toDateKey(day), type: 'Hnojenie', plant: plant.name })
      }
    }
  }

  return tasks
})

function formatDate(key) {
  return parseDateKey(key).toLocaleDateString('sk-SK', { day: 'numeric', month: 'long' })
}

function shiftMonth(amount) {
  month.value = new Date(month.value.getFullYear(), month.value.getMonth() + amount, 1)
}
</script>

<template>
  <p class="page_intro">Prehľad starania sa o tvoje rastliny</p>

  <section class="calendar_panel">
    <div class="calendar_header">
      <button aria-label="predchadzajuci mesiac" @click="shiftMonth(-1)">←</button>
      <h2>{{ monthLabel }}</h2>
      <button aria-label="nasledujuci mesiac" @click="shiftMonth(1)">→</button>
    </div>

    <ul v-if="monthTasks.length" class="task_list">
      <li v-for="(task, index) in monthTasks" :key="`${task.date}-${index}`">
        <strong>{{ formatDate(task.date) }}</strong>
        <span class="task_type">{{ task.type }}</span>
        <span class="task_plant">{{ task.plant }}</span>
      </li>
    </ul>
  </section>

</template>
