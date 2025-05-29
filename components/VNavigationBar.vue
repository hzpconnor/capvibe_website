<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router'
import { useAppUser } from '~/store/appUser'

const { localeRouteMap, localeRoute } = useExtraLocaleRoute()

const config = useRuntimeConfig()
const { isLoggedIn } = useAppUser()
const { t } = useI18n()

interface LinkItem {
  name: string
  description: string
  icon: string
  link: RouteLocationRaw
}
const freeAiTools = computed<LinkItem[]>(() => {
  return [
    {
      name: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.VIDEO_COMPRESSOR.NAME'),
      description: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.VIDEO_COMPRESSOR.DESCRIPTION'),
      icon: 'ai-video',
      link: '#',
    },
    {
      name: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_AVATAR.NAME'),
      description: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_AVATAR.DESCRIPTION'),
      icon: 'ai-avatar',
      link: '#',
    },
    {
      name: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_IMAGE.NAME'),
      description: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_IMAGE.DESCRIPTION'),
      icon: 'ai-image',
      link: '#',
    },
    {
      name: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_VIDEO.NAME'),
      description: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_VIDEO.DESCRIPTION'),
      icon: 'ai-video',
      link: '#',
    },
    {
      name: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_VOICE.NAME'),
      description: t('FOREGROUND.FREE_AI_TOOLS.TOOLS.AI_VOICE.DESCRIPTION'),
      icon: 'ai-voice',
      link: '#',
    },
  ]
})

const resources = computed<LinkItem[]>(() => {
  return [
    {
      name: 'Help Center',
      description: 'Get answers to your questions and learn how to use Capvibe',
      icon: 'help-center',
      link: localeRouteMap.value.help,
    },
    {
      name: 'Careers',
      description: 'Join our team and help shape the future of AI video creation',
      icon: 'careers',
      link: localeRouteMap.value.careers,
    },
    {
      name: 'Blog',
      description: 'Tips, tutorials and insights about creating better video content',
      icon: 'blog',
      link: localeRouteMap.value.blog,
    },
    {
      name: 'Partners',
      description: 'Collaborate with Capvibe and grow your business with us',
      icon: 'partners',
      link: localeRouteMap.value.partners,
    },
  ]
})
</script>

<template>
  <nav class="fixed w-full z-50 bg-black/90 backdrop-blur-sm">
    <div class="container mx-auto px-6 py-4">
      <div class="flex justify-between items-center">
        <div class="flex items-center space-x-8">
          <NuxtLink
            :to="localeRouteMap.home"
            class="focus-visible:outline-none"
          >
            <VSvgImage
              name="CapvibeTitle"
              class="w-[160px]"
            />
          </NuxtLink>

          <div class="hidden md:flex space-x-6">
            <NuxtLink
              :to="localeRoute({ name: 'Home', hash: '#features' })"
              class="text-gray-300 hover:text-white"
            >
              {{ $t('FOREGROUND.FEATURES') }}
            </NuxtLink>

            <ADropdown placement="bottom">
              <div class="text-gray-300 hover:text-white flex items-center cursor-pointer">
                {{ $t('FOREGROUND.FREE_AI_TOOLS.TITLE') }}
                <VSvgIcon
                  name="arrow-down"
                  class="w-4 h-4 ml-1"
                />
              </div>

              <template #overlay>
                <div class="dropdown-content">
                  <div class="dropdown-grid">
                    <NuxtLink
                      v-for="tool in freeAiTools"
                      :key="tool.name"
                      :to="tool.link"
                      class="dropdown-item"
                    >
                      <div class="dropdown-icon">
                        <VSvgIcon
                          :name="tool.icon"
                          class="w-5 h-5"
                        />
                      </div>
                      <div class="dropdown-text">
                        <h4>{{ tool.name }}</h4>
                        <p>{{ tool.description }}</p>
                      </div>
                    </NuxtLink>
                  </div>

                  <div class="mt-4 px-4">
                    <a
                      href="#"
                      class="text-sm text-purple-400 hover:text-purple-300 flex items-center"
                    >
                      <span>{{ $t('FOREGROUND.FREE_AI_TOOLS.VIEW_ALL') }}</span>
                      <VSvgIcon
                        name="arrow-right"
                        class="w-4 h-4 ml-1"
                      />
                    </a>
                  </div>
                </div>
              </template>
            </ADropdown>

            <ADropdown placement="bottom">
              <div class="text-gray-300 hover:text-white flex items-center cursor-pointer">
                Resources
                <VSvgIcon
                  name="arrow-down"
                  class="w-4 h-4 ml-1"
                />
              </div>

              <template #overlay>
                <div class="dropdown-content">
                  <div class="dropdown-grid">
                    <!-- Left Column -->
                    <NuxtLink
                      v-for="resource in resources"
                      :key="resource.name"
                      :to="resource.link"
                      class="dropdown-item"
                    >
                      <div class="dropdown-icon">
                        <VSvgIcon
                          :name="resource.icon"
                          class="w-5 h-5"
                        />
                      </div>
                      <div class="dropdown-text">
                        <h4>{{ resource.name }}</h4>
                        <p>{{ resource.description }}</p>
                      </div>
                    </NuxtLink>
                  </div>
                </div>
              </template>
            </ADropdown>

            <NuxtLink
              :to="localeRoute({ name: 'Home', hash: '#pricing' })"
              class="text-gray-300 hover:text-white"
            >
              {{ $t('FOREGROUND.PRICING') }}
            </NuxtLink>
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <template v-if="!isLoggedIn">
            <NuxtLink
              :to="config.public.dashboardAppUrlMap.signIn"
              external
              class="text-gray-300 hover:text-white"
            >
              {{ $t('FOREGROUND.SIGN_IN') }}
            </NuxtLink>
            <NuxtLink
              :to="config.public.dashboardAppUrlMap.signUp"
              external
              class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-500"
            >
              {{ $t('FOREGROUND.SIGN_UP') }}
            </NuxtLink>
          </template>
          <template v-else>
            <NuxtLink
              :to="config.public.dashboardAppUrlMap.dashboardHome"
              external
              class="text-gray-300 hover:text-white"
            >
              {{ $t('FOREGROUND.MY_DASHBOARD') }}
            </NuxtLink>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
.dropdown-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.dropdown-item {
  display: flex;
  align-items: flex-start;
  padding: 1rem;
  border-radius: 0.5rem;
  transition: all 0.2s;
  text-decoration: none;
  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
  }
}

.dropdown-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  margin-right: 1rem;
  border-radius: 0.5rem;
  background-color: rgba(147, 51, 234, 0.1);
  color: #a855f7;
  flex-shrink: 0;
}

.dropdown-text h4 {
  color: white;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.dropdown-text p {
  color: #9ca3af;
  font-size: 0.875rem;
}

.dropdown-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  margin-right: 1rem;
  border-radius: 0.5rem;
  background-color: rgba(147, 51, 234, 0.1);
  color: #a855f7;
  flex-shrink: 0;
}

.dropdown-content {
  display: block;
  width: 650px;
  background-color: #0A0A15;
  border: 1px solid #333;
  border-radius: 0.75rem;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.8);
  padding: 1.5rem;
}
</style>
