<script lang="ts" setup>
import CapvibeTitle from '~/assets/images/capvibe-title.svg'
import Capvibe from '~/assets/images/capvibe.svg'
import Google from '~/assets/images/google-color.svg'

export type VSvgsName =
  'Google' |
  'Capvibe' |
  'CapvibeTitle'

const props = defineProps<{
  name: VSvgsName
}>()

const components = {
  Google,
  Capvibe,
  CapvibeTitle,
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
