<script lang="ts" setup>
const { locale } = useI18n()
const { isConsentGiven } = useCookieControl()
const config = useRuntimeConfig()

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
  <CookieControl :locale="locale" />
</template>

<style lang="scss">
.cookieControl__BarButtons {
  display: flex;
  justify-content: flex-end;
  button:last-child {
    display: none;
  }
}
</style>
