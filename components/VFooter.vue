<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router'

const { localeRouteMap } = useExtraLocaleRoute()
const { t } = useI18n()
const config = useRuntimeConfig()

const copyright = computed(() => {
  const appName = config.public.appName
  const year = new Date().getFullYear()
  return `© ${year} ${appName}. ${t('FOREGROUND.FOOTER.ALL_RIGHTS_RESERVED')}`
})

interface FooterLink {
  title: string
  links: {
    label: string
    href: RouteLocationRaw
  }[]
}

const footerLinks = computed<FooterLink[]>(() => {
  return [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: localeRouteMap.value.about },
        { label: 'Careers', href: localeRouteMap.value.careers },
        { label: 'Partners', href: localeRouteMap.value.partners },
      ],
    },
    {
      title: 'Video Editor',
      links: [
        { label: 'Add Music To Video', href: '/' },
        { label: 'Add Subtitles To Video', href: '/' },
        { label: 'Add Text To Video', href: '/' },
        { label: 'Audio To Text', href: '/' },
        { label: 'Auto Subtitle Generator', href: '/' },
        { label: 'Video Caption Generator', href: '/' },
        { label: 'Video Compressor', href: '/' },
        { label: 'Video Converter', href: '/' },
        { label: 'Video To Text', href: '/' },
        { label: 'Video Translator', href: '/' },
      ],
    },
    {
      title: 'AI Tools',
      links: [
        { label: 'AI Avatar', href: '/' },
        { label: 'AI Image Generator', href: '/' },
        { label: 'AI Video', href: '/' },
        { label: 'AI Voice Generator', href: '/' },
        { label: 'Eye Contact AI', href: '/' },
        { label: 'Remove Background Noise From Audio', href: '/' },
        { label: 'Remove Background Noise From Video', href: '/' },
        { label: 'Text To Speech', href: '/' },
        { label: 'Video Background Remover', href: '/' },
        { label: 'Voice Dubber', href: '/' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: localeRouteMap.value.blog },
        { label: 'Help Center', href: localeRouteMap.value.help },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms', href: localeRouteMap.value.terms },
        { label: 'Privacy', href: localeRouteMap.value.privacy },
        { label: 'Cookies', href: localeRouteMap.value.cookies },
      ],
    },
  ]
})
</script>

<template>
  <footer class="py-20 border-t border-gray-800">
    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-5 gap-8">
        <div
          v-for="link in footerLinks"
          :key="link.title"
        >
          <h3 class="font-bold mb-4">
            {{ link.title }}
          </h3>
          <ul class="space-y-2">
            <li
              v-for="linkItem in link.links"
              :key="linkItem.label"
            >
              <NuxtLink
                :to="linkItem.href"
                class="text-gray-400 hover:text-white"
              >
                {{ linkItem.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-gray-800 flex justify-between items-center">
        <p class="text-gray-400">
          {{ copyright }}
        </p>
        <div class="flex space-x-4">
          <a
            href="#"
            class="text-gray-400 hover:text-white"
          ><i class="fab fa-twitter" /></a>
          <a
            href="#"
            class="text-gray-400 hover:text-white"
          ><i class="fab fa-instagram" /></a>
          <a
            href="#"
            class="text-gray-400 hover:text-white"
          ><i class="fab fa-tiktok" /></a>
          <a
            href="#"
            class="text-gray-400 hover:text-white"
          ><i class="fab fa-youtube" /></a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>

</style>
