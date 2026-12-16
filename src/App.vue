<script setup>
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <main class="app_layout">
    <AppHeader />
    <div class="page_container">
      <RouterView />
    </div>
  </main>
</template>
