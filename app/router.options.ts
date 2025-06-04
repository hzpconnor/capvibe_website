import type { RouterConfig } from '@nuxt/schema'
import type { RouteRecordRaw } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title: string
    description: string
    layout: 'article' | 'default' | 'help'
  }
}

const articleRoutes: RouteRecordRaw[] = [
  {
    name: 'ArticleDefault',
    path: 'article/:article(.*)',
    component: () => import('~/pages/Article/ArticleDefault.vue'),
    meta: {
      title: '',
      description: '',
      layout: 'article',
    },
  },
  {
    name: 'Blog',
    path: 'blog',
    component: () => import('~/pages/Article/Blog.vue'),
    meta: {
      title: 'TITLE.BLOG',
      description: 'DESCRIPTION.BLOG',
      layout: 'default',
    },
  },
  {
    name: 'BlogDefault',
    path: 'blog/:article(.*)',
    component: () => import('~/pages/Article/BlogDefault.vue'),
    meta: {
      title: '',
      description: '',
      layout: 'article',
    },
  },
  {
    name: 'Help',
    path: 'help/:article(.*)?',
    component: () => import('~/pages/Article/HelpCenter.vue'),
    meta: {
      title: 'TITLE.HELP',
      description: 'DESCRIPTION.HELP',
      layout: 'help',
    },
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
        {
          name: 'VideoCompresser',
          path: 'videoCompresser',
          component: () => import('~/pages/AiTools/VideoCompressor.vue'),          
          meta: {
            title: 'FOREGROUND.FREE_AI_TOOLS.TOOLS.VIDEO_COMPRESSOR.NAME',
            description: 'FOREGROUND.FREE_AI_TOOLS.TOOLS.VIDEO_COMPRESSOR.DESCRIPTION',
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
