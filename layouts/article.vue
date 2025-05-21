<script lang="ts" setup>
import 'github-markdown-css/github-markdown-dark.css'
</script>

<template>
  <div id="layout-article">
    <VNavigationBar />

    <main class="container mx-auto px-4 py-12 pt-32">
      <slot />
    </main>

    <VFooter />
  </div>
</template>

<style lang="scss" scoped>
::v-deep(.markdown-body) {
  background-color: transparent;

  a {
    @apply text-primary-400;
    // color: #c084fc;
    &:hover {
      @apply text-primary-300;
      // color: #d8b4fe;
    }
  }
}
</style>
