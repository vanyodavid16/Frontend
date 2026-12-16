import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import PlantsView from '../views/PlantsView.vue'
import PlantDetailView from '../views/PlantDetailView.vue'
import CalendarView from '../views/CalendarView.vue'
import TodayView from '../views/TodayView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: DashboardView },
    { path: '/plants', component: PlantsView },
    { path: '/plants/:id', component: PlantDetailView },
    { path: '/today', component: TodayView },
    { path: '/calendar', component: CalendarView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
