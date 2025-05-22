<script lang="ts" setup>
import 'github-markdown-css/github-markdown-dark.css'
</script>

<template>
  <div id="layout-help">
    <VNavigationBar />

    <div class="pt-[80px]">
      <slot />
    </div>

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
