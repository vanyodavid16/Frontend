<script setup>
import { reactive } from 'vue'
import { LIGHT_OPTIONS } from '../stores/plantStore'
import { todayISO } from '../utils/date'

const props = defineProps(['plant'])
const emit = defineEmits(['close', 'save'])

function emptyForm() {
  const today = todayISO()
  return {
    name: '',
    image: '',
    wateringFrequency: 10,
    fertilizingFrequency: 30,
    light: 'Svetlé miesta',
    notes: '',
    lastWatered: today,
    lastFertilized: today,
  }
}

const form = reactive(props.plant ? { ...props.plant } : emptyForm())
if (!LIGHT_OPTIONS.includes(form.light)) form.light = 'Svetlé miesta'

function close() {
  emit('close')
}

function submit() {
  if (!form.name.trim()) return
  emit('save', { ...form })
  close()
}
</script>

<template>
  <div class="plant_form_overlay" @click.self="close">
    <form class="plant_form_dialog" @submit.prevent="submit">
      <div class="plant_form_header">
        <div>
          <div>TVOJA ZBIERKA</div>
          <h2>{{ plant ? 'Upraviť rastlinu' : 'Pridať novú rastlinu' }}</h2>
        </div>
        <button type="button" class="plant_form_close" @click="close">x</button>
      </div>
      <label>Názov rastliny
        <input v-model.trim="form.name" placeholder="Názov rastliny">
      </label>
      <label>URL fotografie
        <input v-model.trim="form.image" placeholder="https://...">
      </label>
      <label>Osvetlenie
        <select v-model="form.light">
          <option v-for="option in LIGHT_OPTIONS" :key="option">{{ option }}</option>
        </select>
      </label>
      <div class="plant_form_grid">
        <label>Zalievanie (dni)
          <input v-model.number="form.wateringFrequency" type="number" min="1" max="90">
        </label>
        <label>Hnojenie (dni)
          <input v-model.number="form.fertilizingFrequency" type="number" min="1" max="180">
        </label>
      </div>
      <label>Poznámka
        <textarea v-model="form.notes" rows="3"></textarea>
      </label>
      <div class="plant_form_actions">
        <button type="button" class="button button_secondary" @click="close">Zrušiť</button>
        <button class="button button_primary" type="submit">Uložiť rastlinu</button>
      </div>
    </form>
  </div>
</template>
