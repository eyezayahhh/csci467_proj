import { createRouter, createWebHistory } from 'vue-router'
import { user, loadUser } from '@/authenticator.js'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: () => import('../views/Login.vue') },

  { path: '/associate', component: () => import('@/views/Associate.vue'),    meta: { role: 'associate' } },

  { path: '/hq/quotes', component: () => import('../views/Quotes_HQ.vue'), meta: { role: 'hq' } },

  { path: '/hq/orders', component: () => import('../views/Orders_HQ.vue'),             meta: { role: 'hq' } },

  { path: '/admin', component: () => import('../views/Admin.vue'),      meta: { role: 'admin' } },

  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach(async (to) => {
  if ((to.path === '/admin') || (to.path === '/hq/quotes') || (to.path === '/hq/orders')) return true

  if (!user.value) await loadUser() // restore the session after a page refresh

  // not logged in: only the login page is allowed
  if (!user.value) { return to.path === '/login' ? true : '/login' }

  // logged in: skip the login page
  if (to.path === '/login') return '/associate'

  return true
})

export default router