import type { BlogCollectionItem, HelpCollectionItem } from '@nuxt/content'

export type BlogArticle = BlogCollectionItem
export type HelpArticle = HelpCollectionItem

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

export const useHelp = () => {
  const { data: helps, refresh } = useAsyncData<HelpArticle[]>('help', async () => {
    return queryCollection('help')
      .where('extension', '=', 'md')
      .order('date', 'DESC')
      .all()
  }, { default: () => [] })

  async function fetchList() {
    if (!helps.value?.length) {
      return refresh()
    }
  }

  return {
    helps,
    fetchList,
  }
}
