import { createRouter, createWebHistory } from 'vue-router'
import POS from '../pages/POS.vue'
import Products from '../pages/Products.vue'

const routes = [
  { path: '/', redirect: '/pos' },
  { path: '/pos', component: POS },
  { path: '/products', component: Products }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
