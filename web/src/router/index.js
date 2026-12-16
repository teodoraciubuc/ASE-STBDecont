import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  { path: '/', redirect: '/student' },
  { path: '/student', component: () => import('../views/StudentView.vue') },
  { path: '/secretariat', component: () => import('../views/StaffView.vue') },
],
})

export default router
