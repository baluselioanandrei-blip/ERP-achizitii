// Routes. Hash history (/#/login): GitHub Pages serves only static files,
// so a reload of /login without the hash would answer 404.
import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import LoginView from '../views/LoginView.vue'

const routes = [
  { path: '/', redirect: () => (useAuth().currentUser.value ? '/dashboard' : '/login') },
  { path: '/login', component: LoginView, meta: { title: 'Log in' } },
  {
    path: '/dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { title: 'Dashboard', requiresAuth: true },
  },
  {
    path: '/forgot-password',
    component: () => import('../views/NotBuiltView.vue'),
    props: { title: 'Forgot password' },
    meta: { title: 'Forgot password' },
  },
  {
    path: '/register',
    component: () => import('../views/NotBuiltView.vue'),
    props: { title: 'Register business' },
    meta: { title: 'Register business' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHashHistory(), routes })

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !useAuth().currentUser.value) return '/login'
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · ERP Achiziții` : 'ERP Achiziții'
})

export default router
