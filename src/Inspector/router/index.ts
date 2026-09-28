import type { RouteRecordRaw } from 'vue-router'
import AppLayout from '@/inspector/layouts/AppLayout.vue'
import AuthLayout from '@/inspector/layouts/AuthLayout.vue'

const inspectorRoutes: Array<RouteRecordRaw> = [
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'inspector.dashboard' },
    meta: {
      requireAuth: true,
      title: 'Dashboard'
    },
  },
  {
    name: 'inspector.auth',
    path: '/inspector/auth',
    component: AuthLayout,
    meta: { guest: true },
    children: [
      {
        path: '/inspector/auth/login',
        name: 'inspector.login',
        component: () => import('@/inspector/views/auth/Login.vue'),
        meta: { title: 'Login' }
      },
      {
        path: '/inspector/auth/register',
        name: 'inspector.register',
        component: () => import('@/inspector/views/auth/Register.vue'),
        meta: { title: 'Register' }
      },
      {
        path: '/inspector/auth/reset-password',
        name: 'inspector.reset_password_via_link',
        component: () => import('@/inspector/views/auth/ResetPasswordViaLink.vue'),
        meta: {
          requiresAuth: false,
          guest: true
        }
      },
      {
        path: '/report-signature/:token',
        name: 'report.signature',
        component: () => import('@/inspector/views/reports/ReportSignature.vue'),
        meta: {
          allowIfAuth: true,
          title: 'Report Signature'
        }
      }
    ]
  },
  {
    path: '/inspector',
    name: 'home',
    component: AppLayout,
    redirect: { name: 'inspector.dashboard' },
    meta: { requireAuth: true },
    children: [
      {
        name: 'inspector.dashboard',
        path: '/inspector/dashboard',
        component: () => import('@/inspector/views/dashboard/Dashboard.vue'),
        meta: { title: 'Dashboard' }
      },
      {
        name: 'inspector.reports',
        path: '/inspector/reports',
        redirect: { name: 'inspector.reports.list' },
        children: [
          {
            path: '/inspector/reports/report/:id',
            name: 'inspector.reports.view',
            component: () => import('@/inspector/views/reports/ViewReport.vue'),
            meta: { title: 'View Report' }
          },
          {
            path: '/inspector/reports/list',
            name: 'inspector.reports.list',
            component: () => import('@/inspector/views/reports/ListReports.vue'),
            meta: { title: 'Reports' }
          }
        ]
      },
      {
        name: 'inspector.properties',
        path: '/inspector/properties',
        redirect: { name: 'inspector.properties.list' },
        children: [
          {
            path: '/inspector/properties/add_property',
            name: 'inspector.properties.add',
            component: () => import('@/inspector/views/properties/AddProperty.vue'),
            meta: { title: 'Add Property' }
          },
          {
            path: '/inspector/properties/property/:id',
            name: 'inspector.properties.update',
            component: () => import('@/inspector/views/properties/UpdateProperty.vue'),
            meta: { title: 'Update Property' }
          },
          {
            path: '/inspector/properties/list',
            name: 'inspector.properties.list',
            component: () => import('@/inspector/views/properties/ListProperties.vue'),
            meta: { title: 'Properties' }
          }
        ]
      },
      {
        name: 'inspector.branches',
        path: '/inspector/branches',
        redirect: { name: 'inspector.branches.list' },
        children: [
          {
            path: '/inspector/branches/add_branch',
            name: 'inspector.branches.add',
            component: () => import('@/inspector/views/branches/AddBranch.vue'),
            meta: { title: 'Add Branch' }
          },
          {
            path: '/inspector/branches/branch/:id',
            name: 'inspector.branches.update',
            component: () => import('@/inspector/views/branches/UpdateBranch.vue'),
            meta: { title: 'Update Branch' }
          },
          {
            path: '/inspector/branches/list',
            name: 'inspector.branches.list',
            component: () => import('@/inspector/views/branches/ListBranches.vue'),
            meta: { title: 'Branches' }
          }
        ]
      },
      {
        name: 'inspector.clients',
        path: '/inspector/clients',
        redirect: { name: 'inspector.clients.list' },
        children: [
          {
            path: '/inspector/clients/add_client',
            name: 'inspector.clients.add',
            component: () => import('@/inspector/views/clients/AddClient.vue'),
            meta: { title: 'Add Client' }
          },
          {
            path: '/inspector/clients/client/:id',
            name: 'inspector.clients.update',
            component: () => import('@/inspector/views/clients/UpdateClient.vue'),
            meta: { title: 'Update Client' }
          },
          {
            path: '/inspector/clients/list',
            name: 'inspector.clients.list',
            component: () => import('@/inspector/views/clients/ListClients.vue'),
            meta: { title: 'Clients' }
          },
          {
            path: '/inspector/clients/properties/list/:id',
            name: 'inspector.clients.properties.list',
            component: () => import('@/inspector/views/clients/ListProperties.vue'),
            meta: { title: 'Client Properties' }
          }
        ]
      },
      {
        name: 'inspector.inspection_areas',
        path: '/inspector/inspection_areas',
        redirect: { name: 'inspector.inspection_areas.list' },
        children: [
          {
            path: '/inspector/inspection_areas/list',
            name: 'inspector.inspection_areas.list',
            component: () => import('@/inspector/views/inspection_areas/ListInspectionAreas.vue'),
            meta: { title: 'Inspection Areas' }
          }
        ]
      },
      {
        name: 'inspector.templates',
        path: '/inspector/templates',
        redirect: { name: 'inspector.templates.list' },
        children: [
          {
            path: '/inspector/templates/list',
            name: 'inspector.templates.list',
            component: () => import('@/inspector/views/templates/ListTemplates.vue'),
            meta: { title: 'Templates' }
          }
        ]
      },
      {
        name: 'inspector.settings',
        path: '/inspector/settings',
        component: () => import('@/inspector/views/settings/Settings.vue'),
        meta: { title: 'Settings' }
      },
    ]
  },
  {
    path: '/inspector/billing',
    name: 'inspector.billing',
    component: () => import('@/inspector/views/billing/TrialBilling.vue'),
    meta: {
      requireAuth: true,
      title: 'Billing'
    },
  },
]

export default inspectorRoutes