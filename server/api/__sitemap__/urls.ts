// server/api/__sitemap__/urls.ts
import { defineSitemapEventHandler } from '#imports'
import type { SitemapUrlInput, SitemapUrl } from '#sitemap/types'

const formatPath = (path: string) => {
  return path.replace(/^\/en/, '')
}

const filterUrl = (url: SitemapUrl) => {
  return !url.loc.includes('.navigation')
}

export default defineSitemapEventHandler(async (event) => {
  const helpContents = await queryCollection(event, 'help').all()
  const blogContents = await queryCollection(event, 'blog').all()

  const helpUrls = helpContents.map((item) => {
    return {
      loc: formatPath(item.path),
      _sitemap: 'pages',
    }
  }).filter(filterUrl)

  const blogUrls = blogContents.map((item) => {
    return {
      loc: formatPath(item.path),
      _sitemap: 'pages',
    }
  }).filter(filterUrl)

  return [
    '/',
    '/about',
    '/careers',
    '/partners',
    '/blog',
    '/help',
    ...helpUrls,
    ...blogUrls,
  ] satisfies SitemapUrlInput[]
})
