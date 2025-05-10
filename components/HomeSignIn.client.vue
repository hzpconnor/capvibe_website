<script lang="ts" setup>
import { useAppUser } from '@/client/store/appUser'

const config = useRuntimeConfig()
const { isLoggedIn, refreshUserProfile } = useAppUser()

onMounted(async () => {
  try {
    await refreshUserProfile()
  }
  catch (error) {
    // nothing
  }
})
</script>

<template>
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
</template>

<style lang="scss" scoped>

</style>
