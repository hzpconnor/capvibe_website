import type { RouteLocationAsRelativeGeneric } from 'vue-router'
import type { LocaleUnion } from '@/shared/utils/locale'

export const useExtraLocaleRoute = () => {
  const route = useRoute()
  const locale = route.params.locale as LocaleUnion
  const localeRoute = (routeParams: RouteLocationAsRelativeGeneric) => {
    return {
      ...routeParams,
      params: {
        ...routeParams.params,
        locale,
      },
    }
  }
  const localeRouteMap = computed(() => {
    return {
      home: localeRoute({ name: 'Home' }),
      terms: localeRoute({ name: 'ArticleDefault', params: { article: 'terms' } }),
      privacy: localeRoute({ name: 'ArticleDefault', params: { article: 'privacy' } }),
      cookies: localeRoute({ name: 'ArticleDefault', params: { article: 'cookies' } }),
      about: localeRoute({ name: 'About' }),
      careers: localeRoute({ name: 'Careers' }),
      partners: localeRoute({ name: 'Partners' }),
      blog: localeRoute({ name: 'Blog' }),
      help: localeRoute({ name: 'Help', params: { article: '' } }),
      videoCompresser: localeRoute({ name: 'VideoCompresser' }),
    }
  })

  return {
    localeRoute,
    localeRouteMap,
  }
}
