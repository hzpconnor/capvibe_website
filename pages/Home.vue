<script lang="ts" setup>
import { useAppUser } from '@/client/store/appUser'

const config = useRuntimeConfig()
const { isLoggedIn } = useAppUser()

const videoUrls = {
  original: 'https://oss.capvibe.ai/systemFile/foreground/video_7460080133907565870.mp4',
  scene1: 'https://oss.capvibe.ai/systemFile/foreground/f64e5e4a5d177be077c9fc89ad52bcd6.mp4',
  scene2: 'https://oss.capvibe.ai/systemFile/foreground/7880a342162eb7e087be9eeb3adc6d87.mp4',
  scene3: 'https://oss.capvibe.ai/systemFile/foreground/3fb9214dc66452fdd154a8f98265b1d6.mp4',
  scene4: 'https://oss.capvibe.ai/systemFile/foreground/3a063346c9a779feaf1296f8277e6d4f.mp4',
}

function handleTryFree() {
  navigateTo(
    { path: isLoggedIn.value ? config.public.dashboardAppUrlMap.dashboardHome : config.public.dashboardAppUrlMap.signIn },
    { external: true },
  )
}
</script>

<template>
  <div id="foreground-home">
    <!-- Hero Section -->
    <section class="pb-20">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          <span class="gradient-text">{{ $t('FOREGROUND_HOME.TITLE_BREAKDOWN') }}</span> {{ $t('FOREGROUND_HOME.TITLE_VIRAL_VIDEOS') }}<br>
          {{ $t('FOREGROUND_HOME.TITLE_RECREATE') }} <span class="gradient-text">{{ $t('FOREGROUND_HOME.TITLE_SCENE_BY_SCENE') }}</span>
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('FOREGROUND_HOME.DESCRIPTION') }}
        </p>
        <div class="flex justify-center space-x-4">
          <button
            class="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-500"
            @click="handleTryFree"
          >
            {{ $t('FOREGROUND_HOME.TRY_FREE') }}
          </button>
        </div>

        <!-- Demo Video Grid -->
        <div class="mt-16 grid grid-cols-2 gap-4 max-w-4xl mx-auto">
          <!-- Main Video -->
          <div class="rounded-xl overflow-hidden bg-purple-900/10">
            <div class="aspect-[9/16] relative rounded-lg overflow-hidden">
              <video
                class="w-full h-full object-cover"
                controlsList="nodownload"
                disablePictureInPicture
                loop
                muted
                autoplay
                playsinline
              >
                <source
                  :src="videoUrls.original"
                  type="video/mp4"
                >
              </video>
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              <div class="absolute bottom-4 left-4 right-4">
                <h3 class="text-white text-lg font-semibold mb-1">
                  {{ $t('FOREGROUND_HOME.ORIGINAL_VIRAL_VIDEO') }}
                </h3>
              </div>
            </div>
          </div>

          <!-- Generated Clips Grid -->
          <div class="grid grid-cols-2 gap-4">
            <div class="rounded-xl overflow-hidden bg-purple-900/10">
              <div class="aspect-[9/16] relative rounded-lg overflow-hidden">
                <video
                  class="w-full h-full object-cover theme-preview-video"
                  controlsList="nodownload"
                  disablePictureInPicture
                  loop
                  muted
                  autoplay
                  playsinline
                >
                  <source
                    :src="videoUrls.scene1"
                    type="video/mp4"
                  >
                </video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div class="absolute bottom-2 left-2 right-2">
                  <p class="text-white text-xs">
                    {{ $t('FOREGROUND_HOME.SCENE', { number: 1 }) }}
                  </p>
                </div>
              </div>
            </div>
            <div class="rounded-xl overflow-hidden bg-purple-900/10">
              <div class="aspect-[9/16] relative rounded-lg overflow-hidden">
                <video
                  class="w-full h-full object-cover theme-preview-video"
                  controlsList="nodownload"
                  disablePictureInPicture
                  loop
                  muted
                  autoplay
                  playsinline
                >
                  <source
                    :src="videoUrls.scene2"
                    type="video/mp4"
                  >
                </video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div class="absolute bottom-2 left-2 right-2">
                  <p class="text-white text-xs">
                    {{ $t('FOREGROUND_HOME.SCENE', { number: 2 }) }}
                  </p>
                </div>
              </div>
            </div>
            <div class="rounded-xl overflow-hidden bg-purple-900/10">
              <div class="aspect-[9/16] relative rounded-lg overflow-hidden">
                <video
                  class="w-full h-full object-cover theme-preview-video"
                  controlsList="nodownload"
                  disablePictureInPicture
                  loop
                  muted
                  autoplay
                  playsinline
                >
                  <source
                    :src="videoUrls.scene3"
                    type="video/mp4"
                  >
                </video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div class="absolute bottom-2 left-2 right-2">
                  <p class="text-white text-xs">
                    {{ $t('FOREGROUND_HOME.SCENE', { number: 3 }) }}
                  </p>
                </div>
              </div>
            </div>
            <div class="rounded-xl overflow-hidden bg-purple-900/10">
              <div class="aspect-[9/16] relative rounded-lg overflow-hidden">
                <video
                  class="w-full h-full object-cover theme-preview-video"
                  controlsList="nodownload"
                  disablePictureInPicture
                  loop
                  muted
                  autoplay
                  playsinline
                >
                  <source
                    :src="videoUrls.scene4"
                    type="video/mp4"
                  >
                </video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div class="absolute bottom-2 left-2 right-2">
                  <p class="text-white text-xs">
                    {{ $t('FOREGROUND_HOME.SCENE', { number: 4 }) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section
      id="features"
      class="py-20"
    >
      <div class="container mx-auto px-6">
        <h2 class="text-3xl font-bold text-center mb-16">
          {{ $t('FOREGROUND_HOME.FEATURES.TITLE') }}
        </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
            <h3 class="text-xl font-bold mb-4">
              {{ $t('FOREGROUND_HOME.FEATURES.AI_VIDEO_BREAKDOWN.TITLE') }}
            </h3>
            <p class="text-gray-400">
              {{ $t('FOREGROUND_HOME.FEATURES.AI_VIDEO_BREAKDOWN.DESCRIPTION') }}
            </p>
          </div>
          <!-- Feature 2 -->
          <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
            <h3 class="text-xl font-bold mb-4">
              {{ $t('FOREGROUND_HOME.FEATURES.DYNAMIC_CAPTIONS.TITLE') }}
            </h3>
            <p class="text-gray-400">
              {{ $t('FOREGROUND_HOME.FEATURES.DYNAMIC_CAPTIONS.DESCRIPTION') }}
            </p>
          </div>
          <!-- Feature 3 -->
          <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
            <h3 class="text-xl font-bold mb-4">
              {{ $t('FOREGROUND_HOME.FEATURES.AI_VOICEOVERS.TITLE') }}
            </h3>
            <p class="text-gray-400">
              {{ $t('FOREGROUND_HOME.FEATURES.AI_VOICEOVERS.DESCRIPTION') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Community Stats -->
    <section class="py-20 bg-gray-900/30">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-16">
          {{ $t('FOREGROUND_HOME.COMMUNITY.TITLE') }}<br>
          {{ $t('FOREGROUND_HOME.COMMUNITY.SUBTITLE') }}
        </h2>
        <div class="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div class="bg-purple-900/10 rounded-xl p-6">
            <h3 class="text-4xl font-bold mb-2 text-purple-400">
              {{ $t('FOREGROUND_HOME.COMMUNITY.STATS.ACTIVE_CREATORS.NUMBER') }}
            </h3>
            <p class="text-gray-400">
              {{ $t('FOREGROUND_HOME.COMMUNITY.STATS.ACTIVE_CREATORS.LABEL') }}
            </p>
          </div>
          <div class="bg-purple-900/10 rounded-xl p-6">
            <h3 class="text-4xl font-bold mb-2 text-purple-400">
              {{ $t('FOREGROUND_HOME.COMMUNITY.STATS.VIDEOS_CREATED.NUMBER') }}
            </h3>
            <p class="text-gray-400">
              {{ $t('FOREGROUND_HOME.COMMUNITY.STATS.VIDEOS_CREATED.LABEL') }}
            </p>
          </div>
          <div class="bg-purple-900/10 rounded-xl p-6">
            <h3 class="text-4xl font-bold mb-2 text-purple-400">
              {{ $t('FOREGROUND_HOME.COMMUNITY.STATS.TOTAL_VIEWS.NUMBER') }}
            </h3>
            <p class="text-gray-400">
              {{ $t('FOREGROUND_HOME.COMMUNITY.STATS.TOTAL_VIEWS.LABEL') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section
      id="pricing"
      class="py-20"
    >
      <div class="container mx-auto px-6">
        <h2 class="text-3xl font-bold text-center mb-16">
          {{ $t('FOREGROUND_HOME.FAQ.TITLE') }}
        </h2>
        <div class="max-w-3xl mx-auto space-y-4">
          <div class="border border-purple-900 rounded-xl p-6 hover:bg-purple-900/10 transition">
            <button class="flex justify-between items-center w-full">
              <span class="text-lg font-medium">{{ $t('FOREGROUND_HOME.FAQ.QUESTIONS.HOW_IT_WORKS') }}</span>
              <i class="fas fa-chevron-down text-purple-400" />
            </button>
          </div>
          <div class="border border-purple-900 rounded-xl p-6 hover:bg-purple-900/10 transition">
            <button class="flex justify-between items-center w-full">
              <span class="text-lg font-medium">{{ $t('FOREGROUND_HOME.FAQ.QUESTIONS.VIDEO_TYPES') }}</span>
              <i class="fas fa-chevron-down text-purple-400" />
            </button>
          </div>
          <div class="border border-purple-900 rounded-xl p-6 hover:bg-purple-900/10 transition">
            <button class="flex justify-between items-center w-full">
              <span class="text-lg font-medium">{{ $t('FOREGROUND_HOME.FAQ.QUESTIONS.LANGUAGES') }}</span>
              <i class="fas fa-chevron-down text-purple-400" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gray-900/30">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('FOREGROUND_HOME.CTA.TITLE') }}<br>
          {{ $t('FOREGROUND_HOME.CTA.SUBTITLE') }}
        </h2>
        <button
          class="inline-block bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500"
          @click="handleTryFree"
        >
          {{ $t('FOREGROUND_HOME.CTA.START_FREE') }}
        </button>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.gradient-text {
  background: linear-gradient(90deg, #c084fc 0%, #9333ea 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.card-gradient {
  background: linear-gradient(180deg, rgba(147,51,234,0.1) 0%, rgba(147,51,234,0.05) 100%);
}

.theme-preview-video {
  position: relative;
  transform-origin: center;
  transition: transform 0.6s ease-in-out;
  cursor: pointer;
  &:hover {
    transform: scale(1.5);
  }
}
</style>
