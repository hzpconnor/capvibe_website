<script lang="ts" setup>
import { kebabCase } from 'lodash-es'
import { formatDateByLocale } from '~/shared/utils/tools'
import { useExtraLocaleRoute } from '~/composables/localeRoute'

import { _primary } from '#tailwind-config/theme/colors'

const { locale } = useI18n()
const route = useRoute()
const config = useRuntimeConfig()
const { localeRouteMap } = useExtraLocaleRoute()

const articleName = computed(() => route.params.article as string)
const markdownPath = computed(() => {
  return `/${locale.value}/help/${articleName.value}`
})

const [{ data: page }, { data: surrounds }] = await Promise.all([
  useAsyncData(kebabCase(markdownPath.value), () => queryCollection('help').path(markdownPath.value).first()),
  useAsyncData(`${kebabCase(markdownPath.value)}-surround`, () => {
    return queryCollectionItemSurroundings('help', markdownPath.value, {
      fields: ['description'],
    }).order('date', 'DESC')
  }),
])

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
}

const title = `${config.public.appName} - ${page.value.title}`
const description = page.value.description

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<template>
  <div v-if="page?.body && surrounds">
    <div class="mb-2.5 text-sm font-semibold text-primary gap-1.5 flex flex-col gap-y-8 items-start">
      <div>
        <ABreadcrumb>
          <ABreadcrumbItem>
            <NuxtLink :to="localeRouteMap.help">
              {{ $t('CONTENT.HELP_CENTER') }}
            </NuxtLink>
          </ABreadcrumbItem>

          <ABreadcrumbItem :style="{ color: _primary[400] }">
            {{ page.title }}
          </ABreadcrumbItem>
        </ABreadcrumb>
      </div>

      <div class="space-y-2.5">
        <div class="flex items-center space-x-2">
          <span>Release</span>
          <span>·</span>
          <time>{{ formatDateByLocale(locale, page.date) }}</time>
        </div>

        <div>
          <div class="flex items-center">
            <h1 class="text-3xl text-pretty font-bold">
              {{ page.title }}
            </h1>
          </div>
          <div class="text-lg text-pretty mt-4">
            {{ page.description }}
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-4 border-t border-gray-800">
      <div class="mt-8 pb-24 space-y-12 flex-1">
        <article class="markdown-body">
          <ContentRenderer
            :value="page"
          />
        </article>

        <div>
          <NuxtLink
            :to="localeRouteMap.help"
            class="flex items-center gap-2 text-primary-400"
          >
            <i class="fa-solid fa-arrow-left" />
            <span>
              {{ $t('CONTENT.BACK_TO_HELP_CENTER') }}
            </span>
          </NuxtLink>
        </div>

        <VContentSurround :surround="surrounds" />
      </div>

      <div class="pt-8">
        <VContentToc
          v-if="page.body?.toc"
          :toc="page.body.toc"
        />
      </div>
    </div>
  </div>
</template>
