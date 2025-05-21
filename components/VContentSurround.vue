<script lang="ts" setup>
defineProps<{
  surround: {
    title: string
    description?: string
    path: string
  }[]
}>()

const formatPath = (path: string) => {
  return path.replace(/\/en/, '')
}
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
    <NuxtLink
      v-if="surround[0]"
      :to="formatPath(surround[0].path)"
      class="group block px-6 py-8 rounded-lg border border-gray-600 hover:border-purple-500 transition-colors"
    >
      <div class="inline-flex items-center justify-center rounded-full ring-1 ring-gray-600 mb-4 transition size-8 group-hover:text-purple-500 group-hover:ring-purple-500">
        <i class="fa-solid fa-arrow-left" />
      </div>

      <p class="font-medium text-[15px] text-highlighted mb-1 truncate">{{ surround[0].title }}</p>
      <p class="text-sm text-gray-400 line-clamp-2">{{ surround[0].description }}</p>
    </NuxtLink>

    <NuxtLink
      v-if="surround[1]"
      :to="formatPath(surround[1].path)"
      class="text-right group block px-6 py-8 rounded-lg border border-gray-600 hover:border-purple-500 transition-colors"
    >
      <div class="inline-flex items-center justify-center rounded-full ring-1 ring-gray-600 mb-4 transition size-8 group-hover:text-purple-500 group-hover:ring-purple-500">
        <i class="fa-solid fa-arrow-right" />
      </div>

      <p class="font-medium text-[15px] text-highlighted mb-1 truncate">{{ surround[1].title }}</p>
      <p class="text-sm text-gray-400 line-clamp-2">{{ surround[1].description }}</p>
    </NuxtLink>
  </div>
</template>

<style lang="scss" scoped>

</style>
