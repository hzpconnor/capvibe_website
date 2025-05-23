<script lang="ts" setup>
import type { NavigationItem } from './type'
import { VSubMenu } from './VSubMenu'

const props = defineProps<{
  openKeys: string[]
  selectedKeys: string[]
  items: NavigationItem[]
}>()

const emit = defineEmits<{
  (e: 'update:openKeys' | 'update:selectedKeys', key: string[]): void
  (e: 'click', item: NavigationItem): void
}>()

// [a, a-b, a-b-c, 'a-b-c-d', 'a-b-c-d-e']
const handleOpened = (item: NavigationItem) => {
  const isOpened = !!props.openKeys.find(key => key.includes(item.keyPath))

  if (isOpened) {
    emit('update:openKeys', props.openKeys.filter(key => !key.includes(item.keyPath)))
  }
  else {
    emit('update:openKeys', [...props.openKeys, item.keyPath])
  }
}

const handleSelected = (key: string) => {
  emit('update:selectedKeys', [key])
}

const handleClick = (item: NavigationItem) => {
  emit('click', item)
}

onMounted(() => {
  // const openKeys: string[] = []
  // props.openKeys.forEach((key) => {
  //   const keyList = key.split('-')
  //   keyList.pop()

  //   if (!keyList.length) {
  //     openKeys.push(key)
  //     return
  //   }

  //   while (keyList.length) {
  //     openKeys.push(keyList.join('-'))
  //     keyList.pop()
  //   }
  // })

  // emit('update:openKeys', Array.from(new Set([...openKeys, ...props.openKeys])))
})
</script>

<template>
  <div
    class="v-menu"
  >
    <div>
      <VSubMenu
        :items="items"
        :open-keys="openKeys"
        :selected-keys="selectedKeys"
        @opened="handleOpened"
        @selected="handleSelected"
        @click="handleClick"
      />
    </div>
  </div>
</template>

<style lang="scss">
.v-menu {
  @apply bg-gray-950 border-r border-gray-800;
  padding: 16px 0;
  height: 100%;
  overflow-y: auto;
}

.v-sub-menu__item,
.v-sub-menu__menu-item {
  cursor: pointer;
  font-size: 14px;
  @apply text-gray-400;
  border-radius: 8px;

  &:hover {
    @apply bg-primary-400/20;
  }
}

.v-sub-menu__item--selected {
  @apply text-primary-400;
}

.v-sub-menu__menu-item {
  overflow: hidden;
  display: flex;
  align-items: center;
  height: 40px;
  line-height: 40px;
  padding-right: 34px;
  text-overflow: ellipsis;
  margin-inline: 4px;
  margin-block: 4px;
  width: calc(100% - 8px);
}

.v-sub-menu__item {
  overflow: hidden;
  display: flex;
  align-items: center;
  padding-left: 16px;
  padding-right: 16px;
  height: 40px;
  line-height: 40px;
  text-overflow: ellipsis;
  margin-inline: 4px;
  margin-block: 4px;
  width: calc(100% - 8px);
}

.v-sub-menu__item-sub {
  @apply bg-gray-800/20;
  overflow-y: hidden;
  max-height: 0;
  transition: max-height .4s cubic-bezier(.4,0,.2,1);
}

.v-sub-menu__label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-inline-start: 10px;
}

.v-sub-menu__arrow {
  font-size: 14px;
  margin-inline-start: 8px;
  transform: rotate(0deg);
  transition: transform .2s cubic-bezier(.4,0,.2,1);
  @apply text-gray-500;
}

.v-sub-menu__li--opened {
  & > .v-sub-menu__item-sub {
    max-height: 5000px;
  }

  & > .v-sub-menu__menu-item {
    @apply text-primary-400;

    .v-sub-menu__arrow {
      transform: rotate(180deg);
      @apply text-primary-400;
    }
  }
}
</style>
