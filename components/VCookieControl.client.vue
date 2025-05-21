<script lang="ts" setup>
const { isConsentGiven } = useCookieControl()
const config = useRuntimeConfig()
const { localeRouteMap } = useExtraLocaleRoute()

const win: any = window

watch(isConsentGiven, (newval) => {
  if (newval) {
    initGoogleAnalytics()
  }
}, { immediate: true })

function initGoogleAnalytics() {
  if (
    isConsentGiven.value
    && config.public.nuxtEnv === 'production'
    && config.public.nuxtMode === 'production'
  ) {
    console.log('Google tag is enabled.')
    win.dataLayer = win.dataLayer || []
    function gtag(...args: any[]) {
      win.dataLayer.push(args)
    }
    gtag('js', new Date())
    gtag('config', 'G-RGPH4TX7S2')
  }
}
</script>

<template>
  <CookieControl>
    <template #bar>
      <div class="flex-1 mr-6">
        <h2>{{ $t('COOKIE_CONTROL.TITLE') }}</h2>
        <div class="text-base">
          {{ $t('COOKIE_CONTROL.DESCRIPTION') }}
          <NuxtLink
            :to="localeRouteMap.terms"
            class="underline"
          >{{ $t('COOKIE_CONTROL.TERMS_OF_USE') }}</NuxtLink>
          {{ $t('COOKIE_CONTROL.AND') }}
          <NuxtLink
            :to="localeRouteMap.privacy"
            class="underline"
          >{{ $t('COOKIE_CONTROL.PRIVACY_POLICY') }}</NuxtLink>.
        </div>
      </div>
    </template>
  </CookieControl>
</template>

<style lang="scss">
.cookieControl__BarButtons {
  display: flex;
  justify-content: flex-end;
  button:first-child {
    @apply bg-primary-500 text-white;
  }
  button:last-child {
    display: none;
  }
}
</style>
