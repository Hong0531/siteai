import { defineRouter } from '#q-app/wrappers'
import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
import routes from './routes'

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default defineRouter(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE)
  })

  Router.beforeEach((to, from, next) => {
    console.log('라우터 가드 실행:', to.path)
    
    // Index 페이지(/)는 무조건 접근 허용
    if (to.path === '/') {
      console.log('Index 페이지 접근 허용')
      return next()
    }
    
    // 로그인/회원가입 페이지는 무조건 접근 허용
    if (to.path === '/signin' || to.path === '/signup' || to.path === '/forgot-password') {
      console.log('인증 페이지 접근 허용:', to.path)
      return next()
    }
    
    // 인증이 필요한 페이지에 대해서만 토큰 확인
    if (to.meta?.requiresAuth) {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token') || localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
      const isLoggedIn = !!token
      
      console.log('인증 필요 페이지:', to.path, '토큰 존재:', !!token)
      
      if (!isLoggedIn) {
        console.log('로그인 필요, signin으로 리다이렉트')
        return next({ path: '/signin', query: { redirect: to.fullPath } })
      }
    }
    
    // 게스트 전용 페이지 체크
    if (to.meta?.guestOnly) {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token') || localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
      const isLoggedIn = !!token
      
      if (isLoggedIn) {
        console.log('이미 로그인됨, 홈으로 리다이렉트')
        return next('/')
      }
    }
    
    console.log('라우터 가드 통과:', to.path)
    return next()
  })

  return Router
})
