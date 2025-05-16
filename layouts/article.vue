<script lang="ts" setup>
import 'github-markdown-css/github-markdown-dark.css'
</script>

<template>
  <div id="layout-article">
    <VNavigationBar />

    <main class="container mx-auto px-6 py-12 pt-32 flex justify-center">
      <article class="max-w-4xl markdown-body">
        <slot />
      </article>
    </main>

    <VFooter />
  </div>
</template>

<style lang="scss" scoped>
::v-deep(.markdown-body) {
  background-color: transparent;

  a {
    color: #c084fc;
    &:hover {
      color: #d8b4fe;
    }
  }
}
</style>
