import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../study/Study.vue'),
    },
    {
      path: '/study1',
      component: () => import('../study/study1/Study1.vue'),
    },
  ],
})

export default router
