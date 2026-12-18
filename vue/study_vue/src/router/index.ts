import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../study/study11/auth'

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
    {
      path: '/study11',
      component: () => import('../study/study11/Study11.vue'),
      children: [
        {
          path: 'options',
          component: () => import('../study/study11/Options_Default.vue'),
          children: [
            {
              path: 'list',
              component: () => import('../study/study11/Options_List.vue'),
            },
            {
              path: 'mypage',
              component: () => import('../study/study11/Options_MyPage.vue'),
              meta: { requiresAuth: true }, // 가드에서 확인할 표시
            },
            {
              path: 'item/:id(\\d+)', // 정규식: 숫자만 매칭 (abc는 404로)
              component: () => import('../study/study11/Options_Item.vue'),
            },
          ],
        },
        {
          path: 'composition',
          component: () => import('../study/study11/Composition_Default.vue'),
          children: [
            {
              path: 'list',
              component: () => import('../study/study11/Composition_List.vue'),
            },
            {
              path: 'mypage',
              component: () => import('../study/study11/Composition_MyPage.vue'),
              meta: { requiresAuth: true }, // 가드에서 확인할 표시
            },
            {
              path: 'item/:id(\\d+)', // 정규식: 숫자만 매칭 (abc는 404로)
              component: () => import('../study/study11/Composition_Item.vue'),
            },
          ],
        },
      ],
    },
    {
      path: '/study12',
      component: () => import('../study/study12/Study12.vue'),
    },
    // 404: 위에서 아무것도 안 맞으면 (항상 맨 마지막)
    {
      path: '/:pathMatch(.*)*',
      component: () => import('../study/study11/NotFound.vue'),
    },
  ],
})

// 전역 가드: 모든 이동 직전에 실행
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !auth.loggedIn) {
    alert('로그인이 필요합니다.')
    return false // 이동 취소
  }
})

export default router
