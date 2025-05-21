<script setup lang="ts">
import type { LocaleUnion } from '@/shared/utils/locale'
import { LANGUAGE_ENUM } from '@/shared/utils/locale'
import { delay } from '@/shared/utils/tools'
import { useExtraAppConfig } from '~/store/appConfig'

// svg icons
import 'virtual:svg-icons-register'

const rootRef = ref<HTMLDivElement>()

const config = useRuntimeConfig()
const router = useRouter()
const route = useRoute()
const { t, setLocale } = useI18n()

const { antDesignLocale, antTheme } = useExtraAppConfig()
const curHref = computed(() => router.currentRoute.value.path)

router.beforeEach(async (to, from, next) => {
  next()

  await delay(200)

  if (document && to.hash) {
    const doc = document.querySelector(to.hash)

    if (doc) {
      const scrollElement = getScrollElement(doc as HTMLElement)

      if (scrollElement) {
        scrollElement.scrollTo({
          top: getOffsetTop(doc as HTMLElement) - 80,
          behavior: 'smooth',
        })
      }
      return
    }
  }

  if (rootRef.value) {
    rootRef.value.scrollTo(0, 0)
  }
})

// OgImage
defineOgImageComponent('NuxtSeo', {
  theme: '#9333ea',
  colorMode: 'dark',
  siteLogo: '/capvibe-title.svg',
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
  async ([newTitle, newDescription]) => {
    let title: string | undefined = undefined
    let description: string | undefined = undefined

    if (route.name !== 'ArticleDefault' && route.name !== 'BlogDefault' && route.name !== 'HelpDefault') {
      title = `${config.public.appName} - ${t(newTitle)}`
      description = t(newDescription)
    }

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
  <div
    ref="rootRef"
    class="w-full h-full overflow-auto relative"
  >
    <VCookieControl />
    <AConfigProvider
      :locale="antDesignLocale"
      :theme="antTheme"
    >
      <NuxtLayout :name="route.meta.layout">
        <NuxtPage />
      </NuxtLayout>
    </AConfigProvider>
  </div>
</template>
