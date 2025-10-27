import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Index',
    component: () => import('@/pages/Index.vue')
  },
  {
    path: '/dashboard',
    component: () => import('@/components/DashboardLayout.vue'),
    children: [
      {
        path: '/overview',
        name: 'Overview',
        component: () => import('@/pages/Overview.vue')
      },
      {
        path: '/bookings',
        name: 'Bookings',
        component: () => import('@/pages/Bookings.vue')
      },
      {
        path: '/menu',
        name: 'Menu',
        component: () => import('@/pages/Menu.vue')
      },
      {
        path: '/time-slots',
        name: 'TimeSlots',
        component: () => import('@/pages/TimeSlots.vue')
      },
      {
        path: '/users',
        name: 'Users',
        component: () => import('@/pages/Users.vue')
      },
      {
        path: '/devices',
        name: 'Devices',
        component: () => import('@/pages/Devices.vue')
      },
      {
        path: '/branches',
        name: 'Branches',
        component: () => import('@/pages/Branches.vue')
      },
      {
        path: '/quality-list',
        name: 'QualityList',
        component: () => import('@/pages/QualityList.vue')
      },
      {
        path: '/reviews',
        name: 'Reviews',
        component: () => import('@/pages/Reviews.vue')
      },
      {
        path: '/reports',
        name: 'Reports',
        component: () => import('@/pages/Reports.vue')
      },
      {
        path: '/settings',
        name: 'Settings',
        component: () => import('@/pages/SettingsPage.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
