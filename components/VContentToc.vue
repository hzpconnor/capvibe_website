<template>
  <div
    ref="rootRef"
    class="v-content-toc"
  >
    <div
      :style="containerStyles"
      class="v-content-toc__container"
    >
      <div
        v-if="(toc && toc.links.length) || isTitleShownWithNoContent"
        id="toc-title"
        role="heading"
        aria-level="2"
        class="text-sm font-semibold py-1.5"
      >
        <span class="truncate">
          {{ props.title }}
        </span>
      </div>
      <ul
        v-if="toc && toc.links"
        id="toc-container"
        role="list"
        aria-labelledby="toc-title"
      >
        <li
          v-for="link in toc.links"
          :key="link.text"
          class="toc-topitem-and-sublist"
          role="listitem"
        >
          <div
            :id="`toc-item-${link.id}`"
            class="toc-item toc-topitem text-sm text-gray-400 py-0.5 hover:text-purple-500"
            :class="{ 'active-toc-item active-toc-topitem': activeTocIds.has(link.id) || link.id === lastVisibleHeading }"
            role="heading"
            aria-level="3"
          >
            <NuxtLink
              :to="{ hash: `#${link.id}` }"
              :title="link.text"
              class="toc-link toc-toplink inline-block w-full truncate"
              role="link"
            >
              {{ link.text }}
            </NuxtLink>
          </div>

          <ul
            v-if="isSublistShown && link.children && link.children.length"
            class="toc-sublist"
            role="list"
          >
            <li
              v-for="sublink in link.children"
              :key="sublink.id"
              class="toc-item toc-sublist-item text-sm text-gray-400 py-0.5 hover:text-purple-500"
              :class="{ 'active-toc-item active-toc-sublist-item': activeTocIds.has(sublink.id) || sublink.id === lastVisibleHeading }"
              role="listitem"
              aria-level="4"
            >
              <NuxtLink
                :to="{ hash: `#${sublink.id}` }"
                :title="sublink.text"
                class="toc-link toc-sublink inline-block w-full truncate"
                role="link"
              >
                {{ sublink.text }}
              </NuxtLink>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Toc } from '@nuxt/content'

const props = withDefaults(defineProps<{
  toc: Toc
  isSublistShown?: boolean
  isTitleShownWithNoContent?: boolean
  title?: string
}>(), {
  isSublistShown: true,
  isTitleShownWithNoContent: false,
  title: 'Table of Contents',
})

const rootRef = ref<HTMLElement>()
const activeTocIds = ref<Set<string>>(new Set())
const lastVisibleHeading = ref<string>('')
const containerStyles = ref<Record<string, string>>({})

const observeSections = () => {
  const options = {
    root: null,
    rootMargin: '0px 0px -80% 0px',
    threshold: [0, 0.25, 0.5, 0.75, 1],
  }

  const callback: IntersectionObserverCallback = async (entries: IntersectionObserverEntry[]): Promise<void> => {
    entries.forEach((entry) => {
      const id: string = entry.target.id
      if (entry.isIntersecting) {
        lastVisibleHeading.value = id
        activeTocIds.value.add(id)
      }
      else {
        activeTocIds.value.delete(id)
      }
    })
  }

  const observer: IntersectionObserver = new IntersectionObserver(callback, options)
  const sections: NodeListOf<HTMLElement> = document.querySelectorAll('h2, h3')

  sections.forEach((section: HTMLElement) =>
    observer.observe(section))

  onUnmounted((): void => {
    sections.forEach((section: HTMLElement) =>
      observer.unobserve(section))
  })
}

onMounted(() => {
  observeSections()
})
</script>

<style lang="scss">
.v-content-toc {
  position: sticky;
  top: 80px;
  max-width: 280px;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
}

a {
  text-decoration: none;
  color: inherit;
}

ul, ol {
  list-style: none;
  padding: 0;
  margin: 0;
}

.toc-item {
  @apply border-l-2 pl-1
}

.active-toc-item {
  @apply text-purple-600 border-purple-600
}

.toc-sublist-item {
  @apply pl-4
}
</style>
