<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps({
  error: Object as () => NuxtError,
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="text-center px-4">
      <h1 class="text-9xl font-bold text-gray-800">
        {{ error?.statusCode || '404' }}
      </h1>
      <h2 class="text-2xl font-semibold text-gray-600 mt-4">
        {{ error?.statusMessage || $t('ERROR_404.TITLE') }}
      </h2>
      <p class="text-gray-500 mt-4 mb-8">
        {{ $t('ERROR_404.DESCRIPTION') }}
      </p>
      <NuxtLink
        to="/"
        class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
      >
        {{ $t('ERROR_404.BACK_HOME') }}
      </NuxtLink>
    </div>
  </div>
</template>
