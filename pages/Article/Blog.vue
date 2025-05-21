<script lang="ts" setup>
import { formatDateByLocale } from '~/shared/utils/tools'

const config = useRuntimeConfig()
const { locale } = useI18n()
const { fetchList, articles } = useBlog()
const formatPath = (path: string) => {
  return path.replace(/\/en/, '')
}

await fetchList()
</script>

<template>
  <div>
    <div class="relative">
      <div class="w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col py-20">
        <div class="text-center">
          <h1 class="text-5xl leading-[1.5] font-bold">
            <span class="gradient-text">
              {{ config.public.appName }}
            </span>
            {{ $t('CONTENT.BLOG') }}
          </h1>
          <div class="text-xl/8  text-balance mt-6 text-gray-500">
            {{ $t('CONTENT.BLOG_DESCRIPTION') }}
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 mb-4">
      <h2 class="text-2xl font-semibold">
        {{ $t('CONTENT.BLOG_SUBTITLE') }}
      </h2>
    </div>

    <div class="flex flex-col gap-8 lg:gap-y-16 sm:grid sm:grid-cols-2 mb-12 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="article in articles"
        :key="article.id"
        data-orientation="vertical"
        class="relative group/blog-post rounded-lg overflow-hidden flex flex-col ring-1 hover:ring-primary-500 transition"
      >
        <div class="relative overflow-hidden aspect-[16/9] w-full pointer-events-none p-2">
          <NuxtImg
            class="object-cover w-full h-full transform transition-transform duration-200 group-hover/blog-post:scale-110"
            :src="article.image"
            loading="lazy"
            placeholder
          />
        </div>
        <div class="min-w-0 flex-1 flex flex-col p-4 sm:p-6">
          <NuxtLink
            :to="formatPath(article.path)"
            tabindex="-1"
            aria-label="Nuxt UI v3"
            class="focus:outline-none peer"
          >
            <span
              class="absolute inset-0"
              aria-hidden="true"
            />
          </NuxtLink>
          <div class="flex items-center gap-2 mb-2">
            <span class="font-medium inline-flex items-center text-xs px-2 py-1 gap-1 rounded-md bg-primary-500 text-primary ring-1 ring-inset ring-primary-400">
              <span class="truncate">Release</span>
            </span>
            <time class="text-sm text-gray-400">
              {{ formatDateByLocale(locale, article.date) }}
            </time>
          </div>
          <h2 class="text-xl text-pretty font-semibold text-highlighted">
            {{ article.title }}
          </h2>
          <div class="mt-1 text-base text-pretty text-gray-500">
            {{ article.description }}
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>
