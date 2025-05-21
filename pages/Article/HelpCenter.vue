<script lang="ts" setup>
import { formatDateByLocale } from '@/shared/utils/tools'

const { locale } = useI18n()
const config = useRuntimeConfig()

const { fetchList, helps } = useHelp()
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
            {{ $t('CONTENT.HELP_CENTER') }}
          </h1>
          <div class="text-xl/8  text-balance mt-6 text-gray-500">
            {{ $t('CONTENT.HELP_CENTER_DESCRIPTION') }}
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 pb-24">
      <ul class="divide-y divide-gray-800">
        <li
          v-for="help in helps"
          :key="help.id"
          class="flex items-center py-3 gap-2"
        >
          <NuxtImg
            :src="help.image"
            width="64"
            height="32"
            class="rounded border border-gray-800 object-cover"
            loading="lazy"
            placeholder
          />

          <NuxtLink
            :to="formatPath(help.path)"
            class="font-medium text-nowrap flex-grow lg:flex-grow-0 text-xl"
          >
            {{ help.title }}
          </NuxtLink>

          <p class="text-gray-500 lg:block flex-grow truncate text-base">
            {{ help.description }}
          </p>

          <span class="font-medium inline-flex items-center text-xs px-2 py-1 gap-1 bg-info/10 text-info ring-1 ring-primary-500 ring-inset rounded-full bg-primary-400/20">
            {{ formatDateByLocale(locale, help.date) }}
          </span>

          <NuxtLink
            :to="formatPath(help.path)"
            class="rounded-md font-medium inline-flex items-center px-2.5 py-1.5 text-xs gap-1.5 text-primary-400 hover:text-white focus:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <span>{{ $t('CONTENT.READ_MORE') }}</span>
            <i class="fa-solid fa-arrow-right" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>
