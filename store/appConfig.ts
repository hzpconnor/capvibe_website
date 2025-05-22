import type { Locale } from 'ant-design-vue/es/locale-provider'

import { theme } from 'ant-design-vue'
import enUS from 'ant-design-vue/es/locale/en_US'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import { LANGUAGE_ENUM, type LocaleUnion } from '@/shared/utils/locale'

const ANT_DESIGN_LOCALE = {
  [LANGUAGE_ENUM.ZH]: zhCN,
  [LANGUAGE_ENUM.EN]: enUS,
}

export const useExtraAppConfig = createGlobalState(() => {
  const route = useRoute()
  const config = useRuntimeConfig()

  const locale = ref(route.params.locale as LocaleUnion ?? LANGUAGE_ENUM.EN)
  const antDesignLocale = ref<Locale>(ANT_DESIGN_LOCALE[locale.value] ?? enUS)

  watch(locale, (value) => {
    antDesignLocale.value = ANT_DESIGN_LOCALE[value] ?? enUS
  })

  return {
    javaServerUrl: config.public.javaServerUrl,
    locale,
    antDesignLocale,
    antTheme: {
      algorithm: [theme.darkAlgorithm],
      token: {
        colorPrimary: '#9333ea',
      },
      components: {
        Select: {
          controlItemBgActive: '#767676',
          colorTextQuaternary: '#fff',
          colorBgContainer: '#121826',
        },
        Input: {
          colorBgContainer: '#121826',
          colorBorder: '#374151',
          colorTextPlaceholder: '#9ca3af',
        },
        Pagination: {
          colorBgContainer: '#883ae1',
          colorBgTextActive: '',
          colorText: '#fff',
          colorPrimaryHover: '',
          colorPrimary: '',
          colorPrimaryBorder: '',
        },
        Slider: {
          colorPrimaryBorderHover: '#834eb5',
          colorPrimaryBorder: '#834eb5',
          colorBgElevated: '#fff',
          handleSizeHover: 8,
          handleSize: 8,
          handleLineWidth: 1,
        },
        Menu: {
          colorItemTextSelected: '#a855f7',
          colorItemText: '#9ca3af',
        },
      },
    },
  }
})
