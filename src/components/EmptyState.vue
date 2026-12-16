<script setup>
defineProps(['title', 'buttonText', 'to'])
</script>

<template>
  <div class="empty_state">
    <h3>{{ title }}</h3>
    <RouterLink :to="to" class="button button_primary">{{ buttonText }}</RouterLink>
  </div>
</template>
