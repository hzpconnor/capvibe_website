<script lang="ts" setup>
const { locale } = useI18n()
const markdownPath = computed(() => {
  return `/${locale.value}/cookies`
})

const { data: page } = await useAsyncData(() => queryCollection('content').path(markdownPath.value).first())

if (!page.value) {
  navigateTo('/')
}
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
  />
</template>
