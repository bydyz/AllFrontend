import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../views/Layout.vue'
import Dashboard from '../views/Dashboard.vue'
import AboutIcon from '../views/AboutIcon.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: { title: '总览', icon: 'DataBoard' }
      },
      {
        path: 'aboutIcon',
        name: 'AboutIcon',
        component: AboutIcon,
        meta: { title: 'icon的使用', icon: 'Document' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router