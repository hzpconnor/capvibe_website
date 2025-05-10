import type { RouterConfig } from '@nuxt/schema'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

export default {
  // https://router.vuejs.org/api/interfaces/routeroptions.html#routes
  routes: (_routes) => [
    {
      path: '/:locale(en)',
      children: [
        {
          name: 'Home',
          path: '',
          component: () => import('~/pages/Home.vue'),
          meta: {
            title: 'TITLE.HOME',
          },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'Home', params: { locale: 'en' } },
    },
  ],
} satisfies RouterConfig
