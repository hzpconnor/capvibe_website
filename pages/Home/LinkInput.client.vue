<script lang="ts" setup>
import isURL from 'validator/lib/isURL'
import { message } from 'ant-design-vue'
import { useAppUser } from '@/store/appUser'

interface ContentPlatform {
  name: string
  icon: 'YouTube' | 'TikTok' | 'Instagram'
  placeholder: string
}

const { t } = useI18n()
const linkInputRef = ref<HTMLInputElement | null>(null)
const platformIconRef = ref<HTMLDivElement | null>(null)

const link = ref('')
const platformIndex = ref(0)
const platforms = computed<ContentPlatform[]>(() => [
  // { name: 'YouTube', icon: 'YouTube', placeholder: 'Paste YouTube links here' },
  { name: 'TikTok', icon: 'TikTok', placeholder: t('FOREGROUND_HOME.LINK_INPUT.PLACEHOLDER', { platform: t('FOREGROUND_HOME.LINK_INPUT.TIK_TOK') }) },
  {
    name: 'Instagram',
    icon: 'Instagram',
    placeholder: t('FOREGROUND_HOME.LINK_INPUT.PLACEHOLDER', { platform: t('FOREGROUND_HOME.LINK_INPUT.INSTAGRAM') }),
  },
])
const currentPlatform = computed(() => platforms.value[platformIndex.value])
const modalDescription = computed(() => {
  const platforms = [
    `<span class="text-[#00F2EA] font-medium">${t('FOREGROUND_HOME.LINK_INPUT.TIK_TOK')}</span>`,
    `<span class="font-medium instagram-name">${t('FOREGROUND_HOME.LINK_INPUT.INSTAGRAM')}</span>`,
  ]
  return t('FOREGROUND_HOME.LINK_INPUT.MODAL_DESCRIPTION', {
    platforms: platforms.join(', '),
  })
})

const { focused } = useFocusWithin(linkInputRef)
const { play, playState } = useAnimate(platformIconRef, [
  { opacity: 0 },
  { opacity: 0.5 },
  { opacity: 1 },
], {
  duration: 500,
})

useIntervalFn(() => {
  if (playState.value === 'finished') {
    play()
  }

  platformIndex.value = platformIndex.value >= platforms.value.length - 1 ? 0 : platformIndex.value + 1
}, 3000)

const { isLoggedIn } = useAppUser()
const config = useRuntimeConfig()

const handleAiCaptionsClick = () => {
  if (!link.value) {
    return
  }

  if (!isURL(link.value)) {
    message.error(t('FOREGROUND_HOME.LINK_INPUT.INVALID_URL'))
    return
  }

  if (!isLoggedIn.value) {
    localStorage.setItem('VIDEO_PLATFORM_LINK', link.value)
    navigateTo(config.public.dashboardAppUrlMap.signIn, { external: true })
    return
  }

  navigateTo(`${config.public.dashboardAppUrlMap.dashboardHome}?video_link=${link.value}`, { external: true })
}
</script>

<template>
  <div class="max-w-5xl mx-auto mb-12 flex items-center justify-center">
    <div
      class="relative h-[80px] flex-grow max-w-lg bg-gray-800 rounded-2xl py-2 px-5 pr-2 flex items-center shadow-lg input-container"
    >
      <div
        ref="platformIconRef"
        class="h-6 w-6 mr-3 relative platform-icon-container flex-shrink-0"
      >
        <VSvgImage
          :name="currentPlatform.icon"
          class="h-6 w-6 platform-icon"
        />
      </div>

      <div
        class="pr-6 flex-grow flex items-center h-full border-b border-gray-700/50"
      >
        <input
          id="linkInput"
          ref="linkInputRef"
          v-model="link"
          :placeholder="currentPlatform.placeholder"
          autocomplete="off"
          type="text"
          class="bg-transparent flex-1 text-gray-300 outline-none placeholder-gray-500 text-lg"
        >
      </div>

      <button
        id="aiCaptionsBtn"
        class="h-full bg-purple-600 text-white text-lg px-6 rounded-xl hover:bg-purple-500 transition shadow-lg ai-button"
        @click="handleAiCaptionsClick"
      >
        {{ $t('FOREGROUND_HOME.LINK_INPUT.AI_CAPTION') }}
      </button>

      <Transition name="input-tips">
        <div
          v-if="focused"
          id="inputTips"
          class="absolute text-gray-300 text-sm px-5 py-3 rounded-xl mt-3 left-0 right-0 top-full z-10 shadow-lg pointer-events-none"
        >
          <div
            class="absolute -top-2 left-8 w-4 h-4 transform rotate-45 border-t border-l border-[#a855f74d]"
            style="backdrop-filter: blur(12px); background: rgba(31, 31, 31, 0.9)"
          />
          <p v-html="modalDescription" />
        </div>
      </Transition>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.input-tips-enter-active,
.input-tips-leave-active {
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.input-tips-enter-from,
.input-tips-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.input-tips-enter-to,
.input-tips-leave-from {
  opacity: 1;
  transform: translateY(0);
}

#inputTips {
  backdrop-filter: blur(12px);
  background: rgba(31, 31, 31, 0.9);
  border: 1px solid rgba(168, 85, 247, 0.3);
  transition: all 0.3s ease;
}

.input-container {
  transition: transform 0.3s ease;
  backdrop-filter: blur(8px);
  background: rgba(31, 31, 31, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.input-container:focus-within {
  transform: scale(1.02);
  border-color: rgba(168, 85, 247, 0.5);
}

::v-deep(#inputTips) {
  .instagram-name {
    background: linear-gradient(45deg, #fcaf45, #e1306c, #833ab4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}
</style>
