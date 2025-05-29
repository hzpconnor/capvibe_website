<script lang="ts" setup>

</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="pt-32 pb-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl font-bold mb-6">
          <span class="gradient-text">{{ $t('VIDEO_COMPRESSOR.HERO.TITLE') }}</span>
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('VIDEO_COMPRESSOR.HERO.DESCRIPTION') }}
        </p>
      </div>
    </section>


    <!-- Why Join Us Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-8 text-center">
            {{ $t('VIDEO_COMPRESSOR.FEATURES.TITLE') }}
          </h2>          
          <div class="grid md:grid-cols-3 gap-12">
            <div class="bg-purple-900/5 rounded-xl p-6 hover:bg-purple-900/10 transition">
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.REDUCE_FILE_SIZE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.REDUCE_FILE_SIZE.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/5 rounded-xl p-6 hover:bg-purple-900/10 transition">
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.FAST_SECURE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.FAST_SECURE.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/5 rounded-xl p-6 hover:bg-purple-900/10 transition">
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.NO_WATERMARK.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.NO_WATERMARK.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('VIDEO_COMPRESSOR.CTA.TITLE') }}
        </h2>
        <div class="flex justify-center space-x-4">
          <a class="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500">{{
            $t('VIDEO_COMPRESSOR.CTA.BUTTON') }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped></style>
