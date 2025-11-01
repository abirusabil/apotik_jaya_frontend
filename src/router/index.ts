import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Dashboard from '@/pages/Dashboard.vue'
import Suplier from '@/pages/suplier/Suplier.vue'
import Category from '@/pages/category/Category.vue'
import Medicine from '@/pages/medicine/Medicine.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: Dashboard,
    },
    {
      path:'/medicine',
      name:'medicine',
      component:Medicine
    },
    {
      path:'/suplier',
      name:'suplier',
      component:Suplier
    },
    {
      path:'/category',
      name:'category',
      component:Category
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
