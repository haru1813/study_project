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
    {
      path: '/study2',
      component: () => import('../study/study2/Study2.vue'),
    },
    {
      path: '/study3',
      component: () => import('../study/study3/Study3.vue'),
    },
    {
      path: '/study4',
      component: () => import('../study/study4/Study4.vue'),
    },
    {
      path: '/study5',
      component: () => import('../study/study5/Study5.vue'),
    },
    {
      path: '/study6',
      component: () => import('../study/study6/Study6.vue'),
    },
    {
      path: '/study7',
      component: () => import('../study/study7/Study7.vue'),
    },
    {
      path: '/study8',
      component: () => import('../study/study8/Study8.vue'),
    },
    {
      path: '/study9',
      component: () => import('../study/study9/Study9.vue'),
    },
    {
      path: '/study10',
      component: () => import('../study/study10/Study10.vue'),
      // 중첩 라우트: 부모 화면 안의 <RouterView />에 그려진다
      children: [
        {
          path: 'options', // 앞에 / 없음 → /study10/options
          component: () => import('../study/study10/Options_Default.vue'),
          children: [
            {
              path: 'user/:id', // :id = 경로 파라미터
              name: 'options-user',
              component: () => import('../study/study10/Options_User.vue'),
            },
          ],
        },
        {
          path: 'composition',
          component: () => import('../study/study10/Composition_Default.vue'),
          children: [
            {
              path: 'user/:id',
              name: 'composition-user',
              component: () => import('../study/study10/Composition_User.vue'),
            },
          ],
        },
      ],
    },
  ],
})

export default router
