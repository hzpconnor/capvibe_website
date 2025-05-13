<script setup lang="ts">
import type { LocaleUnion } from '@/shared/utils/locale'
import { LANGUAGE_ENUM } from '@/shared/utils/locale'
import { useExtraAppConfig } from '~/store/appConfig'

const config = useRuntimeConfig()
const route = useRoute()
const { t, setLocale } = useI18n()

const { antDesignLocale, antTheme } = useExtraAppConfig()

defineOgImageComponent('NuxtSeo', {
  theme: '#9333ea',
  colorMode: 'dark',
  siteLogo: '/capvibe-title.svg',
})

useHead({
  link: [
    { rel: 'canonical', href: config.public.mainAppUrl },
  ],
})

watch(
  () => route.params.locale as LocaleUnion | undefined,
  (newLocale) => {
    setLocale(newLocale || LANGUAGE_ENUM.EN)
  },
  { immediate: true },
)

watch(
  () => [route.meta.title, route.meta.description],
  ([newTitle, newDescription]) => {
    useSeoMeta({
      title: `${config.public.appName} - ${t(newTitle)}`,
      description: t(newDescription),
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="w-full h-full">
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
