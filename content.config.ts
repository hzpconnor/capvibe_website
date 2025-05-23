import { defineContentConfig, defineCollection, z } from '@nuxt/content'
import { asSitemapCollection } from '@nuxtjs/sitemap/content'

const defaultSchema = z.object({
  image: z.string().editor({ input: 'media' }),
  date: z.string().date(),
})

const helpSchema = z.object({
  date: z.string().date(),
  menuIcon: z.string(),
})

export default defineContentConfig({
  collections: {
    article: defineCollection({
      type: 'page',
      source: 'en/article/**',
      schema: defaultSchema,
    }),
    blog: defineCollection(asSitemapCollection({
      type: 'page',
      source: 'en/blog/**',
      schema: defaultSchema,
    })),
    help: defineCollection(asSitemapCollection({
      type: 'page',
      source: 'en/help/**',
      schema: helpSchema,
    })),
  },
})
