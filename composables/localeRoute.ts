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
      terms: localeRoute({ name: 'Terms' }),
      privacy: localeRoute({ name: 'Privacy' }),
      cookies: localeRoute({ name: 'Cookies' }),
      about: localeRoute({ name: 'About' }),
      careers: localeRoute({ name: 'Careers' }),
      partners: localeRoute({ name: 'Partners' }),
    }
  })

  return {
    localeRoute,
    localeRouteMap,
  }
}
