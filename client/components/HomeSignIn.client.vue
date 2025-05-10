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
  <NuxtLink v-if="!isLoggedIn" :to="config.public.dashboardAppUrlMap.signIn" external class="text-gray-300 hover:text-white">
    {{ $t('FOREGROUND.SIGN_IN') }}
  </NuxtLink>
  <NuxtLink v-else :to="config.public.dashboardAppUrlMap.dashboardHome" external class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-500">
    {{ $t('FOREGROUND.GET_STARTED') }}
  </NuxtLink>
</template>

<style lang="scss" scoped>

</style>
