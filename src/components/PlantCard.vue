<script setup>
defineProps(['plant'])
</script>

<template>
  <article class="plant_card">
    <div class="plant_card_photo">
      <img :src="plant.image" :alt="plant.name" loading="lazy">
    </div>

    <div class="plant_card_body">
      <h3 class="plant_card_title">{{ plant.name }}</h3>

      <div class="plant_care_details">
        <span>Osvetlenie: {{ plant.light }}</span>
        <span>Zalievanie: každých {{ plant.wateringFrequency }} dní</span>
        <span>Hnojenie: každých {{ plant.fertilizingFrequency }} dní</span>
      </div>

      <RouterLink :to="`/plants/${plant.id}`" class="text_link">
        Zobraziť detail →
      </RouterLink>
    </div>
  </article>
</template>
