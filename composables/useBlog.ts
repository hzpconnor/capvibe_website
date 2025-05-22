import type { BlogCollectionItem, HelpCollectionItem, ContentNavigationItem } from '@nuxt/content'
import { h, type VNode } from 'vue'
import { flatMapDeep } from 'lodash-es'
import type { NavigationItem } from '~/components/VMenu/type'

export type BlogArticle = BlogCollectionItem
export type HelpArticle = HelpCollectionItem
export interface HelpNavigation extends ContentNavigationItem {
  icon: string
  menuIcon: string
  date: string
  children?: HelpNavigation[]
}

export const useBlog = () => {
  const { data: articles, refresh } = useAsyncData<BlogArticle[]>('blog', async () => {
    return queryCollection('blog')
      .where('extension', '=', 'md')
      /* .select('title', 'date', 'image', 'description', 'path', 'authors', 'category') */
      .order('date', 'DESC')
      .all()
      .then(res => res.filter(article => article.path !== '/blog'))
  }, { default: () => [] })

  async function fetchList() {
    if (!articles.value?.length) {
      return refresh()
    }
  }

  return {
    articles,
    // featuredArticle,
    fetchList,
  }
}

const formatNavigationItem = (items: HelpNavigation[], parent: NavigationItem | null): NavigationItem[] => {
  return items.map((item) => {
    const i: NavigationItem = {
      key: item.path,
      label: item.title,
      icon: h('i', { class: item.icon || item.menuIcon }),
      page: Boolean(item.page),
      parent,
      keyPath: parent ? `${parent.keyPath || ''}-${item.path}` : item.path,
    }

    i.children = item.children
      ? formatNavigationItem(item.children, i)
      : undefined

    return i
  })
}

const flatMapNavigation = (items: NavigationItem[]): NavigationItem[] => {
  return flatMapDeep(items, (item) => {
    if (item && 'children' in item && item.children) {
      return flatMapNavigation(item.children)
    }

    return item
  })
}

export const useHelp = () => {
  const { locale } = useI18n()
  const route = useRoute()

  const { data: helps, refresh: refreshHelpList } = useAsyncData<HelpArticle[]>('help', async () => {
    return queryCollection('help')
      .where('extension', '=', 'md')
      .order('date', 'DESC')
      .all()
  }, { default: () => [] })

  const { data: helpsNavigations, refresh: refreshHelpNavigation } = useAsyncData<NavigationItem[]>('helpNavigation', async () => {
    const response = await queryCollectionNavigation('help', ['menuIcon', 'date']) as HelpNavigation[]
    const target = response.find(nav => nav.title.toUpperCase() === locale.value.toLocaleUpperCase())

    if (target && target.children) {
      const navs = target.children[0].children

      if (!navs) {
        return []
      }

      return formatNavigationItem(navs, null)
    }

    return []
  }, { default: () => [] })

  const flatNavigations = computed(() => flatMapNavigation(helpsNavigations.value))
  const firstNavItem = computed(() => {
    const menuItem = flatNavigations.value.find(item => item && 'children' in item && !item.children)

    if (menuItem && menuItem.key) {
      return menuItem
    }

    return null
  })

  function fetchList() {
    if (!helps.value.length) {
      return refreshHelpList()
    }
  }

  function fetchHelpNavigation() {
    if (!helpsNavigations.value.length) {
      return refreshHelpNavigation()
    }
  }

  const articleName = computed(() => route.params.article as string)
  const markdownPath = computed(() => {
    return `/${locale.value}/help/${articleName.value}`
  })

  return {
    helps,
    helpsNavigations,
    flatNavigations,
    firstNavItem,
    fetchList,
    fetchHelpNavigation,
    articleName,
    markdownPath,
  }
}
