import process from 'node:process'
import path from 'node:path'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import svgLoader from 'vite-svg-loader'
import { defineOrganization } from 'nuxt-schema-org/schema'
import packageJson from './package.json'

// Google tag (gtag.js)
const googleTagScripts = process.env.NUXT_ENV === 'production' && process.env.NUXT_MODE === 'production'
  ? [{ async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-RGPH4TX7S2' }]
  : []

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    // 'nitro-cloudflare-dev', // 暂时禁用以避免 Windows 兼容性问题
    '@nuxtjs/i18n',
    '@ant-design-vue/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/sitemap',
    // https://nuxtseo.com/docs/sitemap/guides/content
    // Must be after @nuxtjs/sitemap
    '@nuxt/content',
    '@nuxtjs/robots',
    'nuxt-og-image',
    'nuxt-schema-org',
    '@dargmuesli/nuxt-cookie-control',
    '@nuxt/image',
  ],
  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'canonical', href: 'https://www.capvibe.ai' },
        { rel: 'icon', type: 'image/svg+xml', href: '/capvibe.svg' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' },
      ],
      script: [
        ...googleTagScripts,
      ],
    },
  },

  css: [
    '~/assets/css/style.scss',
  ],

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },
  site: {
    url: process.env.NUXT_MAIN_APP_URL,
    name: packageJson.app.name,
  },
  runtimeConfig: {
    public: {
      nuxtEnv: process.env.NUXT_ENV,
      nuxtMode: process.env.NUXT_MODE,
      appName: packageJson.app.name,
      siteName: packageJson.app.siteName,
      javaServerUrl: process.env.NUXT_JAVA_SERVER_URL,
      mainAppUrl: process.env.NUXT_MAIN_APP_URL,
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

    prerender: {
      crawlLinks: true,
      routes: [
        '/',
      ],
    },
  },

  vite: {
    optimizeDeps: {
      exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util']
    },
    plugins: [
      svgLoader({
        defaultImport: 'component',
        svgoConfig: {
          plugins: [
            {
              name: 'cleanupIds',
              params: {
                remove: true,
                minify: false,
              },
            },
            'removeXMLProcInst',
            'removeTitle',
          ],
        },
      }),
      createSvgIconsPlugin({
        iconDirs: [path.resolve(__dirname, './assets/icons')],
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
  // https://nuxt.com/modules/cookie-control
  cookieControl: {
    isControlButtonEnabled: false,
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en',
    experimental: {
      generatedLocaleFilePathFormat: 'off',
    },
    locales: [
      { code: 'en', name: 'English', files: ['en/en.json', 'en/seo.json'] },
    ],
  },
  // https://github.com/harlan-zw/nuxt-seo/issues/370#issuecomment-2567235044
  // https://nuxtseo.com/docs/og-image/guides/zero-runtime
  ogImage: {
    zeroRuntime: true,
  },
  // robots.txt
  robots: {
  },
  // https://nuxtseo.com/docs/schema-org/guides/setup-identity
  schemaOrg: {
    identity: defineOrganization({
      name: packageJson.app.name,
      logo: '/capvibe-logo.png',
    }),
  },
  // sitemap.xml
  sitemap: {
    sources: [
      '/api/__sitemap__/urls',
    ],
    excludeAppSources: true,
  },
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    exposeConfig: true,
  },
})
