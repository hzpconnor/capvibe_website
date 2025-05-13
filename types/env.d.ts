/// <reference types="@cloudflare/workers-types/2023-07-01" />

declare module 'h3' {
  interface H3EventContext {
    cf: CfProperties
    cloudflare: {
      request: Request
      env: Env
      context: ExecutionContext
    }
  }
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NUXT_MODE: string
      NUXT_MAIN_APP_URL: string
      NUXT_JAVA_SERVER_URL: string
      NUXT_DASHBOARD_APP_URL: string
      NUXT_DASHBOARD_LOCAL: string
    }
  }
}

export {}
