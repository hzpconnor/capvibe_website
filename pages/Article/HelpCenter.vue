<script lang="ts" setup>
import { kebabCase } from 'lodash-es'
import type { NavigationItem } from '~/components/VMenu/type'
import { formatDateByLocale } from '~/shared/utils/tools'
import { useExtraLocaleRoute } from '~/composables/localeRoute'

import { _primary } from '#tailwind-config/theme/colors'

const { locale } = useI18n()
const config = useRuntimeConfig()
const { localeRouteMap } = useExtraLocaleRoute()

const route = useRoute()
const { fetchHelpNavigation, firstNavItem, helpsNavigations, flatNavigations, markdownPath } = useHelp()

await fetchHelpNavigation()

const [{ data: page }, { data: surrounds }] = await Promise.all([
  useAsyncData(`${kebabCase(markdownPath.value)}-page`, () => queryCollection('help').path(markdownPath.value).first()),
  useAsyncData(`${kebabCase(markdownPath.value)}-surround`, () => {
    return queryCollectionItemSurroundings('help', markdownPath.value, {
      fields: ['description'],
    }).where('extension', '=', 'md')
  }),
])

const selectedKeys = useState<string[]>('selectedKeys', () => [])
const openKeys = useState<string[]>('openKeys', () => [])

const handleClick = (item: NavigationItem) => {
  navigateTo(formatRoutePath(item.key as string))
}

const updateSelectedKeys = () => {
  const menuItem = flatNavigations.value.find(item => item && item.key && (item.key as string).includes(route.path))

  if (menuItem) {
    selectedKeys.value = [menuItem.key]
    openKeys.value = Array.from(menuItem.parent ? new Set([...openKeys.value, menuItem.parent.keyPath]) : openKeys.value)
  }
}

if (!page.value) {
  if (firstNavItem.value) {
    navigateTo(formatRoutePath(firstNavItem.value.key))
  }
}
else {
  const title = `${config.public.appName} - ${page.value.title}`
  const description = page.value.description

  updateSelectedKeys()

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    twitterTitle: title,
    twitterDescription: description,
  })
}
</script>

<template>
  <div class="grid grid-cols-10 gap-10">
    <div class="overflow-y-auto max-h-[calc(100vh-80px)] sticky top-[80px] col-span-2">
      <VMenu
        v-model:open-keys="openKeys"
        v-model:selected-keys="selectedKeys"
        :items="helpsNavigations"
        @click="handleClick"
      />
    </div>

    <main class="col-span-8">
      <div
        v-if="page?.body && surrounds"
        class="grid grid-cols-10 gap-10"
      >
        <div class="col-span-8 mt-8 pb-24">
          <div class="text-sm font-semibold text-primary gap-1.5 flex flex-col gap-y-8 items-start">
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

          <div class="space-y-12">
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
        </div>

        <div class="col-span-2">
          <VContentToc
            v-if="page.body?.toc"
            :toc="page.body.toc"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<style lang="scss" scoped>

</style>
