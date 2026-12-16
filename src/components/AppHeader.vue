<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const links = [
  { to: '/', label: 'Prehľad' },
  { to: '/plants', label: 'Moje rastliny' },
  { to: '/today', label: 'Dnes' },
  { to: '/calendar', label: 'Kalendár' },
]
const today = new Date().toLocaleDateString('sk-SK')

function isActive(to) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
  <header class="app_header">
    <RouterLink to="/" class="header_brand">Plant Care</RouterLink>
    <nav aria-label="Hlavná navigácia">
      <RouterLink
        v-for="item in links"
        :key="item.to"
        :to="item.to"
        class="header_nav_link"
        :class="{ is_active: isActive(item.to) }"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
    <span class="header_date">{{ today }}</span>
  </header>
</template>
