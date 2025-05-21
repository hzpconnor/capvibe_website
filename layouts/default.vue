<script lang="ts" setup>

</script>

<template>
  <div id="layout-default">
    <VNavigationBar />

    <main class="container mx-auto pt-32">
      <slot />
    </main>

    <VFooter />
  </div>
</template>
