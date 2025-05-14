<script setup lang="ts">
import type { LocaleUnion } from '@/shared/utils/locale'
import { LANGUAGE_ENUM } from '@/shared/utils/locale'
import { useExtraAppConfig } from '~/store/appConfig'

const config = useRuntimeConfig()
const router = useRouter()
const route = useRoute()
const { t, setLocale } = useI18n()

const { antDesignLocale, antTheme } = useExtraAppConfig()
const curHref = computed(() => router.currentRoute.value.path)

// OgImage
defineOgImageComponent('NuxtSeo', {
  theme: '#9333ea',
  colorMode: 'dark',
  siteLogo: '/capvibe-title.svg',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://www.capvibe.ai' },
  ],
})

// Locale
watch(
  () => route.params.locale as LocaleUnion | undefined,
  (newLocale) => {
    setLocale(newLocale || LANGUAGE_ENUM.EN)
  },
  { immediate: true },
)

// Meta attributes title and description
watch(
  () => [route.meta.title, route.meta.description],
  ([newTitle, newDescription]) => {
    const title = `${config.public.appName} - ${t(newTitle)}`
    const description = t(newDescription)

    useSeoMeta({
      title,
      description,
      // Open Graph
      ogType: 'website',
      ogSiteName: config.public.siteName,
      ogUrl: `${config.public.mainAppUrl}${curHref.value}`,
      ogTitle: title,
      ogDescription: description,
      // Twitter
      // twitterSite: '@capvibe',
      // twitterCreator: '@capvibe',
      twitterTitle: title,
      twitterDescription: description,
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="w-full h-full">
    <VCookieControl />
    <AConfigProvider
      :locale="antDesignLocale"
      :theme="antTheme"
    >
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </AConfigProvider>
  </div>
</template>
