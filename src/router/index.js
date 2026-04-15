import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ToronyReszletek from '@/views/ToronyReszletek.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/torony/:id',
      name: 'toronyReszletek',
      component: ToronyReszletek
    }
  ],
})

export default router
