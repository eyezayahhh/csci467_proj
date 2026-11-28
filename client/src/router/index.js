import { createRouter, createWebHistory } from 'vue-router'
// import { user, loadUser } from '../auth'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: () => import('../views/Login.vue') },

  // Interface 1: associate
  { path: '/associate',        component: () => import('@/views/Associate.vue'),    meta: { role: 'associate' } },
  // { path: '/quotes/new',       component: () => import('../views/associate/NewQuote.vue'),    meta: { role: 'associate' } },
  // { path: '/quotes/:id/edit',  component: () => import('../views/associate/EditQuote.vue'),   meta: { role: 'associate' } },

  // Interface 2: HQ quote review
  // { path: '/hq/quotes',        component: () => import('../views/hq/ReviewList.vue'),         meta: { role: 'hq' } },
  // { path: '/hq/quotes/:id',    component: () => import('../views/hq/ReviewQuote.vue'),        meta: { role: 'hq' } },

  // Interface 3: HQ orders
  // { path: '/hq/orders',        component: () => import('../views/hq/Orders.vue'),             meta: { role: 'hq' } },
  // { path: '/hq/orders/:id',    component: () => import('../views/hq/ConvertOrder.vue'),       meta: { role: 'hq' } },

  // Interface 4: admin
  // { path: '/admin/associates', component: () => import('../views/admin/Associates.vue'),      meta: { role: 'admin' } },
  // { path: '/admin/quotes',     component: () => import('../views/admin/QuoteSearch.vue'),     meta: { role: 'admin' } },

  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory(), routes })

function homeFor(role) {
  switch (role) {
    case 'associate': return '/associate'
    case 'hq':        return '/hq/quotes'
    case 'admin':     return '/admin/associates'
    default:          return '/login'
  }
}

router.beforeEach(async (to) => {
  // if (!user.value) await loadUser() // restore the session after a page refresh

  // not logged in: only the login page is allowed
  // if (!user.value) { return to.path === '/login' ? true : '/login' }

  // logged in: skip the login page
  // if (to.path === '/login') return homeFor(user.value.role) 

  // wrong role for this page: send them home
  // if (to.meta.role && to.meta.role !== user.value.role) { return homeFor(user.value.role) }

  return true
})

export default router