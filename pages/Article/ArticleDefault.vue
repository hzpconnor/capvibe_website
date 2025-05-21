<script lang="ts" setup>
import { kebabCase } from 'lodash-es'
import { formatDateByLocale } from '~/shared/utils/tools'

const { locale } = useI18n()
const route = useRoute()
const config = useRuntimeConfig()

const articleName = computed(() => route.params.article as string)
const markdownPath = computed(() => {
  return `/${locale.value}/article/${articleName.value}`
})

const { data: page } = await useAsyncData(kebabCase(markdownPath.value), () => queryCollection('article').path(markdownPath.value).first())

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
  <div v-if="page?.body">
    <div class="mb-2.5 text-sm font-semibold text-primary gap-1.5 flex flex-col gap-y-8 items-start">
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

    <div class="flex gap-4 pt-4 border-t border-gray-700">
      <div>
        <article class="markdown-body">
          <ContentRenderer
            :value="page"
          />
        </article>
      </div>

      <div>
        <VContentToc
          v-if="page.body?.toc"
          :toc="page.body.toc"
        />
      </div>
    </div>
  </div>
</template>
