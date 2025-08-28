const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'create', component: () => import('pages/CreatePage/Input.vue'), meta: { requiresAuth: true } },
      { path: 'templates', component: () => import('pages/TemplatesPage.vue'), meta: { requiresAuth: true } },
      { path: 'projects', component: () => import('pages/ProjectsPage.vue'), meta: { requiresAuth: true } },
      { path: 'analytics', component: () => import('pages/AnalyticsPage.vue'), meta: { requiresAuth: true } },
      //{ path: 'settings', component: () => import('pages/SettingsPage.vue'), meta: { requiresAuth: true } },
      { path: 'profile', component: () => import('pages/ProfilePage.vue'), meta: { requiresAuth: true } },
      { path: 'notifications', component: () => import('pages/NotificationsPage.vue'), meta: { requiresAuth: true } },
      { path: 'editor/:id', component: () => import('pages/EditPage.vue'), meta: { requiresAuth: true } },
      { path: 'preview', component: () => import('pages/ViewPage/BasicView.vue') },
      { path: 'view/:id', component: () => import('pages/ViewPage/BasicView.vue') },
      { path: 'signin', component: () => import('pages/SignPage/signin.vue'), meta: { guestOnly: true } },
      { path: 'signup', component: () => import('pages/SignPage/signUp.vue'), meta: { guestOnly: true } },
      { path: 'forgot-password', component: () => import('pages/SignPage/forgotPassword.vue'), meta: { guestOnly: true } },

    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
