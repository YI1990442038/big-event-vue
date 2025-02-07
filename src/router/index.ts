import { createRouter, createWebHistory } from 'vue-router'

import ArticleChannel from '@/views/article/ArticleChannel.vue'
import LoginPage from '@/views/login/LoginPage.vue'
import LayoutContainer from '@/views/layout/LayoutContainer.vue'
import ArticleManage from '@/views/article/ArticleManege.vue'
import UserAvatar from '@/views/user/UserAvatar.vue'
import UserPassword from '@/views/user/UserPassword.vue'
import UserProfile from '@/views/user/UserProfile.vue'

import { useUserStore } from '@/stores'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/',
      name: 'layout',
      component: LayoutContainer,
      redirect: '/login',
      children: [
        {
          path: '/article/manage',
          name: 'article-manage',
          component: ArticleManage,
        },
        {
          path: '/article/channel',
          name: 'article-channel',
          component: ArticleChannel,
        },
        {
          path: '/user/avatar',
          name: 'user-avatar',
          component: UserAvatar,
        },
        {
          path: '/user/password',
          name: 'user-password',
          component: UserPassword,
        },
        {
          path: '/user/profile',
          name: 'user-profile',
          component: UserProfile,
        },
      ],
    },
  ],
})

// 登录拦截（导航守卫）
router.beforeEach((to) => {
  // 如果没有token，且访问的不是登录页面，则跳转到登录页面
  const userStore = useUserStore()
  if (!userStore.token && to.name !== 'login') {
    return { name: 'login' }
  }
  // 其他情况放行
  return true
})

export default router
