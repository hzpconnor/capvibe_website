import { createGlobalState, useStorage } from '@vueuse/core'

export const ACCESS_TOKEN_KEY = 'ACCESS_TOKEN_KEY'

export const useAppToken = createGlobalState(() => {
  const token = useStorage(ACCESS_TOKEN_KEY, '', undefined, {
    mergeDefaults(storageValue, defaults) {
      return defaults || storageValue
    },
  })

  return {
    token,
    removeToken() {
      token.value = ''
    },
  }
})
