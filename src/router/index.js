// Routes. Hash history (/#/login): GitHub Pages serves only static files,
// so a reload of /login without the hash would answer 404.
import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import { menu } from './menu.js'
import LoginView from '../views/LoginView.vue'
import AppLayout from '../components/layout/AppLayout.vue'

const NotBuilt = () => import('../views/NotBuiltView.vue')
const SupplierForm = () => import('../views/purchasing/SupplierFormView.vue')

// A page with a route but no view yet, shown inside the app frame.
const notBuilt = (path, title) => ({ path, component: NotBuilt, props: { title, inApp: true }, meta: { title } })

const built = ['/dashboard', '/suppliers']
const placeholders = [
  ...menu.flatMap((s) => s.items).filter((i) => !built.includes(i.to)).map((i) => notBuilt(i.to, i.label)),
  notBuilt('/suppliers/:id', 'Supplier'),
  notBuilt('/purchase-requests/:id', 'Purchase request'),
  notBuilt('/goods-receipts/new', 'New goods receipt'),
  notBuilt('/profile', 'My profile'),
]

const routes = [
  { path: '/login', component: LoginView, meta: { title: 'Log in' } },
  {
    path: '/forgot-password',
    component: NotBuilt,
    props: { title: 'Forgot password' },
    meta: { title: 'Forgot password' },
  },
  {
    path: '/register',
    component: NotBuilt,
    props: { title: 'Register business' },
    meta: { title: 'Register business' },
  },
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/dashboard' },
      { path: 'dashboard', component: () => import('../views/DashboardView.vue'), meta: { title: 'Dashboard' } },
      {
        path: 'suppliers',
        component: () => import('../views/purchasing/SuppliersListView.vue'),
        meta: { title: 'Suppliers' },
      },
      { path: 'suppliers/new', component: SupplierForm, meta: { title: 'Add supplier' } },
      { path: 'suppliers/:id(\\d+)/edit', component: SupplierForm, meta: { title: 'Edit supplier' } },
      ...placeholders,
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHashHistory(), routes })

router.beforeEach((to) => {
  if (to.matched.some((r) => r.meta.requiresAuth) && !useAuth().currentUser.value) return '/login'
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · SupplyMe` : 'SupplyMe'
})

export default router
