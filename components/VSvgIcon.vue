<script lang="ts">
export default defineComponent({
  name: 'VSvgIcon',
  props: {
    prefix: {
      type: String,
      default: 'icon',
    },
    name: {
      type: String,
      required: true,
    },
    color: {
      type: String,
    },
    size: {
      type: [Number, String],
      default: 16,
    },
  },
  setup(props) {
    const symbolId = computed(() => `#${props.prefix}-${props.name}`)
    const styles = computed(() => {
      return {
        color: props.color,
        fontSize: props.size ? `${props.size}px` : undefined,
      }
    })
    return { symbolId, styles }
  },
})
</script>

<template>
  <div
    :style="styles"
    class="v-svg-icon"
  >
    <svg aria-hidden="true">
      <use :xlink:href="symbolId" />
    </svg>
  </div>
</template>

<style lang="scss">
.v-svg-icon {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  color: currentColor;
  user-select: none;
  svg {
    width: 1em;
    height: 1em;
  }
}
</style>
