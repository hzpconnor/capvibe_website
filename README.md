# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Deploy

Deploy to Cloudflare.

```bash
# npm deploy to production
npm run deploy
# deploy to test
npm run deploy:dev

# pnpm deploy to production
pnpm run deploy
# deploy to test
pnpm run deploy:dev
```

## Router config file

Router file path `./app/router.options.ts`.

After modify the `title` and `description` attributes of object `meta`, the `title` and `description` of the page will change.

```html
  <title>Capvibe - Auto AI caption generator, Professional Video Captioning Tool</title>
  <meta name="description" content="Transform your videos with Capvibe's AI Caption Generator. Generate professional captions with dynamic animations, AI voiceovers, and 100+ caption styles. Perfect for content creators, marketers, and video editors. Try free daily video captioning.">
```

## Internationalization(i18n)

i18n files path: 

- **./i18n/locales/en.json**
- **./i18n/locales/seo.json**

## Content

Static text content file path: `./content/en/*.md`, Steps to create static text content:

- Create a markdown file in the `./content/en` directory, for example: `./content/en/cookies.md`.
- Create a Vue component with the same name in the `./pages/Article` directory, using `CamelCase` convention with capitalize first letter, for example: `Cookies.vue`
- The component content is:
```html
<script lang="ts" setup>
// example: const { data: page } = await useAsyncData(() => queryCollection('content').path('/en/cookies').first())
const { data: page } = await useAsyncData(() => queryCollection('content').path('/en/YourFile').first())
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
  />
</template>
```
- Open it `./app/router.options.ts` router file, then add the route to the `articleRoutes` array.

