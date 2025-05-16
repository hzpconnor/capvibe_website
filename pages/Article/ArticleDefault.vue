<script lang="ts" setup>
const route = useRoute()
const articleName = computed(() => route.params.article as string)
const markdownPath = computed(() => {
  return `/en/${articleName.value}`
})

const page = await queryCollection('content').path(markdownPath.value).first()

if (!page) {
  navigateTo('/')
}
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
  />
</template>
