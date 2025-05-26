<script lang="ts" setup>
import CapvibeTitle from '~/assets/images/capvibe-title.svg'
import Capvibe from '~/assets/images/capvibe.svg'
import Google from '~/assets/images/google-color.svg'
import YouTube from '~/assets/images/youtube.svg'
import TikTok from '~/assets/images/tiktok.svg'
import Instagram from '~/assets/images/instagram.svg'

export type VSvgsName =
  'Google' |
  'Capvibe' |
  'CapvibeTitle' |
  'YouTube' |
  'TikTok' |
  'Instagram'

defineProps<{
  name: VSvgsName
}>()

const components = {
  Google,
  Capvibe,
  CapvibeTitle,
  YouTube,
  TikTok,
  Instagram,
}
</script>

<template>
  <component
    :is="components[name]"
    class="v-svg-image"
  />
</template>

<style lang="scss" scoped>

</style>
