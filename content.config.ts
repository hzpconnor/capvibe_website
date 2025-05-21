import { defineContentConfig, defineCollection, z } from '@nuxt/content'

const defaultSchema = z.object({
  image: z.string().editor({ input: 'media' }),
  date: z.string().date(),
  draft: z.boolean().optional(),
  category: z.enum(['Article', 'Blog', 'Help']),
})

export default defineContentConfig({
  collections: {
    article: defineCollection({
      type: 'page',
      source: 'en/article/*',
      schema: defaultSchema,
    }),
    blog: defineCollection({
      type: 'page',
      source: 'en/blog/*',
      schema: defaultSchema,
    }),
    help: defineCollection({
      type: 'page',
      source: 'en/help/*',
      schema: defaultSchema,
    }),
  },
})
