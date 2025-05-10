<script lang="ts" setup>
const { t } = useI18n()
const config = useRuntimeConfig()

const copyright = computed(() => {
  const appName = config.public.appName
  const year = new Date().getFullYear()
  return `© ${year} ${appName}. ${t('FOREGROUND.FOOTER.ALL_RIGHTS_RESERVED')}`
})
</script>

<template>
  <div id="layout-foreground">
    <nav class="fixed w-full z-50 bg-black/90 backdrop-blur-sm">
      <div class="container mx-auto px-6 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center space-x-8">
            <NuxtLink :to="{ name: 'Home' }">
              <VSvgImage
                name="CapvibeTitle"
                class="w-[160px]"
              />
            </NuxtLink>

            <div class="hidden md:flex space-x-6">
              <a
                href="#features"
                class="text-gray-300 hover:text-white"
              >{{ $t('FOREGROUND.FEATURES') }}</a>
              <a
                href="#solutions"
                class="text-gray-300 hover:text-white"
              >{{ $t('FOREGROUND.SOLUTIONS') }}</a>
              <a
                href="#resources"
                class="text-gray-300 hover:text-white"
              >{{ $t('FOREGROUND.RESOURCES_LINK') }}</a>
              <a
                href="#pricing"
                class="text-gray-300 hover:text-white"
              >{{ $t('FOREGROUND.PRICING') }}</a>
            </div>
          </div>

          <HomeSignIn />
        </div>
      </div>
    </nav>

    <div class="pt-32">
      <slot />
    </div>

    <footer class="py-20 border-t border-gray-800">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-5 gap-8">
          <div>
            <h3 class="font-bold mb-4">
              {{ $t('FOREGROUND.COMPANY.TITLE') }}
            </h3>
            <ul class="space-y-2">
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.COMPANY.ABOUT_US') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.COMPANY.CAREERS') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.COMPANY.PRESS') }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-4">
              {{ $t('FOREGROUND.PRODUCT.TITLE') }}
            </h3>
            <ul class="space-y-2">
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.PRODUCT.FEATURES') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.PRODUCT.PRICING') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.PRODUCT.UPDATES') }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-4">
              {{ $t('FOREGROUND.RESOURCES.TITLE') }}
            </h3>
            <ul class="space-y-2">
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.RESOURCES.BLOG') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.RESOURCES.HELP_CENTER') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.RESOURCES.GUIDES') }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-4">
              {{ $t('FOREGROUND.SOCIAL.TITLE') }}
            </h3>
            <ul class="space-y-2">
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.SOCIAL.TWITTER') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.SOCIAL.INSTAGRAM') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.SOCIAL.TIKTOK') }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-4">
              {{ $t('FOREGROUND.LEGAL.TITLE') }}
            </h3>
            <ul class="space-y-2">
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.LEGAL.TERMS') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.LEGAL.PRIVACY') }}</a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-400 hover:text-white"
                >{{ $t('FOREGROUND.LEGAL.COOKIES') }}</a>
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
  </div>
</template>

<style lang="scss" scoped>
#layout-foreground {
  height: 100vh;
  overflow-y: auto;
}
</style>
