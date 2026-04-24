import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/views/layout/index.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页仪表盘', icon: 'dashboard' }
      },
      {
        path: 'leads',
        name: 'Leads',
        component: () => import('@/views/leads/index.vue'),
        meta: { title: '线索管理', icon: 'leads' }
      },
      {
        path: 'customers',
        name: 'Customers',
        component: () => import('@/views/customers/index.vue'),
        meta: { title: '客户管理', icon: 'customers' }
      },
      {
        path: 'contacts',
        name: 'Contacts',
        component: () => import('@/views/contacts/index.vue'),
        meta: { title: '联系人管理', icon: 'contacts' }
      },
      {
        path: 'opportunities',
        name: 'Opportunities',
        component: () => import('@/views/opportunities/index.vue'),
        meta: { title: '商机管理', icon: 'opportunities' }
      },
      {
        path: 'follow-ups',
        name: 'FollowUps',
        component: () => import('@/views/follow-ups/index.vue'),
        meta: { title: '跟进记录', icon: 'follow-ups' }
      },
      {
        path: 'contracts',
        name: 'Contracts',
        component: () => import('@/views/contracts/index.vue'),
        meta: { title: '合同订单', icon: 'contracts' }
      },
      {
        path: 'payments',
        name: 'Payments',
        component: () => import('@/views/payments/index.vue'),
        meta: { title: '回款管理', icon: 'payments' }
      },
      {
        path: 'approvals',
        name: 'Approvals',
        component: () => import('@/views/approvals/index.vue'),
        meta: { title: '审批中心', icon: 'approvals' }
      },
      {
        path: 'reports',
        name: 'Reports',
        component: () => import('@/views/reports/index.vue'),
        meta: { title: '报表分析', icon: 'reports' }
      },
      {
        path: 'notifications',
        name: 'Notifications',
        component: () => import('@/views/notifications/index.vue'),
        meta: { title: '消息通知', icon: 'notifications' }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/profile/index.vue'),
        meta: { title: '个人中心', icon: 'profile' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  document.title = to.meta.title ? `${to.meta.title} - CRM后台管理系统` : 'CRM后台管理系统'
  
  if (to.meta.requiresAuth === false) {
    if (userStore.isLoggedIn) {
      next('/dashboard')
    } else {
      next()
    }
  } else {
    if (userStore.isLoggedIn) {
      next()
    } else {
      next('/login')
    }
  }
})

export default router
