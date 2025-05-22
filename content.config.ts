import { defineContentConfig, defineCollection, z } from '@nuxt/content'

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
      source: 'en/article/**/*.md',
      schema: defaultSchema,
    }),
    blog: defineCollection({
      type: 'page',
      source: 'en/blog/**/*.md',
      schema: defaultSchema,
    }),
    help: defineCollection({
      type: 'page',
      source: 'en/help/**',
      schema: helpSchema,
    }),
  },
})
