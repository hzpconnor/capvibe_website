import process from 'node:process'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import svgLoader from 'vite-svg-loader'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    'nitro-cloudflare-dev',
    '@nuxtjs/i18n',
    '@ant-design-vue/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
  ],
  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/capvibe.svg' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' },
      ],
    },
  },

  css: [
    '~/assets/css/style.scss',
  ],
  runtimeConfig: {
    public: {
      appName: 'Capvibe',
      javaServerUrl: process.env.NUXT_JAVA_SERVER_URL,
      dashboardAppUrl: process.env.NUXT_DASHBOARD_APP_URL,
      dashboardAppUrlMap: {
        dashboardHome: '/app/dashboard/home',
        signIn: '/app/sign-in',
        signUp: '/app/sign-up',
      },
    },
  },
  compatibilityDate: '2024-11-01',

  nitro: {
    preset: 'cloudflare-pages',

    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },

  vite: {
    plugins: [
      svgLoader({
        defaultImport: 'component',
        svgoConfig: {
          plugins: [
            {
              name: 'cleanupIds',
              params: {
                remove: true,
                minify: true,
              },
            },
            'removeXMLProcInst',
            'removeTitle',
          ],
        },
      }),
      createSvgIconsPlugin({
        iconDirs: ['~/assets/icons'],
        symbolId: 'icon-[dir]-[name]',
        svgoOptions: {
          plugins: [
            {
              name: 'convertColors',
              params: {
                currentColor: true,
              },
            },
            {
              name: 'cleanupIDs',
              params: {
                remove: true,
                minify: true,
              },
            },
            'removeXMLProcInst',
            'convertStyleToAttrs',
            'removeTitle',
            'removeStyleElement',
          ],
        },
      }),
    ],
  },
  postcss: {
    plugins: {
      autoprefixer: {},
    },
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', files: ['./en/en.json', './en/seo.json'] },
    ],
  },
  tailwindcss: {},
})
