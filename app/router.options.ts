import type { RouterConfig } from '@nuxt/schema'
import type { RouteRecordRaw } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title: string
    description: string
    layout: 'article' | 'default'
  }
}

const articleRoutes: RouteRecordRaw[] = [
  // {
  //   name: 'ArticleDefault',
  //   path: 'article/:article(.*)',
  //   component: () => import('~/pages/Article/ArticleDefault.vue'),
  //   meta: {
  //     title: '',
  //     description: '',
  //     layout: 'article',
  //   },
  // },
  {
    path: 'article',
    children: [
      {
        name: 'Cookies',
        path: 'cookies',
        component: () => import('~/pages/Article/Cookies.vue'),
        meta: {
          title: 'TITLE.COOKIES',
          description: 'DESCRIPTION.COOKIES',
          layout: 'article',
        },
      },
      {
        name: 'Privacy',
        path: 'privacy',
        component: () => import('~/pages/Article/Privacy.vue'),
        meta: {
          title: 'TITLE.PRIVACY',
          description: 'DESCRIPTION.PRIVACY',
          layout: 'article',
        },
      },
      {
        name: 'Terms',
        path: 'terms',
        component: () => import('~/pages/Article/Terms.vue'),
        meta: {
          title: 'TITLE.TERMS',
          description: 'DESCRIPTION.TERMS',
          layout: 'article',
        },
      },
      // new article routes
    ],
  },
]

export default {
  // https://router.vuejs.org/api/interfaces/routeroptions.html#routes
  routes: _routes => [
    {
      path: '/:locale(en)?',
      children: [
        {
          name: 'Home',
          path: '',
          component: () => import('~/pages/Home/Home.vue'),
          meta: {
            title: 'TITLE.HOME',
            description: 'DESCRIPTION.HOME',
            layout: 'default',
          },
        },
        {
          name: 'About',
          path: 'about',
          component: () => import('~/pages/About.vue'),
          meta: {
            title: 'TITLE.ABOUT',
            description: 'DESCRIPTION.ABOUT',
            layout: 'default',
          },
        },
        {
          name: 'Careers',
          path: 'careers',
          component: () => import('~/pages/Careers.vue'),
          meta: {
            title: 'TITLE.CAREERS',
            description: 'DESCRIPTION.CAREERS',
            layout: 'default',
          },
        },
        {
          name: 'Partners',
          path: 'partners',
          component: () => import('~/pages/Partners.vue'),
          meta: {
            title: 'TITLE.PARTNERS',
            description: 'DESCRIPTION.PARTNERS',
            layout: 'default',
          },
        },
        ...articleRoutes,
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'Home' },
    },
  ],
} satisfies RouterConfig
