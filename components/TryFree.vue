<script lang="ts" setup>
import { useAppUser } from '~/store/appUser'

const config = useRuntimeConfig()
const { isLoggedIn } = useAppUser()

function handleTryFree() {
  navigateTo(
    { path: isLoggedIn.value ? config.public.dashboardAppUrlMap.dashboardHome : config.public.dashboardAppUrlMap.signIn },
    { external: true },
  )
}
</script>

<template>
  <div
    class="try-free"
    @click="handleTryFree"
  >
    <slot />
  </div>
</template>
