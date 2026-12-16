import { defineStore } from 'pinia'
import { ref } from 'vue'
import { initialPlants } from '../data/initialPlants'

const STORAGE_KEY = 'plant_care_plants'

export const LIGHT_OPTIONS = ['Svetlé miesta', 'Polosvetlé miesta', 'Tienisté miesta']

function loadPlants() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : initialPlants.map(plant => ({ ...plant }))
  } catch {
    return initialPlants.map(plant => ({ ...plant }))
  }
}

export const usePlantStore = defineStore('plants', () => {
  const plants = ref(loadPlants())

  function savePlants() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants.value))
  }

  function addPlant(plant) {
    plants.value.unshift({ ...plant, id: Date.now() })
    savePlants()
  }

  function updatePlant(id, updates) {
    plants.value = plants.value.map(plant => (plant.id === id ? { ...plant, ...updates } : plant))
    savePlants()
  }

  function removePlant(id) {
    plants.value = plants.value.filter(plant => plant.id !== id)
    savePlants()
  }

  return { plants, addPlant, updatePlant, removePlant }
})
