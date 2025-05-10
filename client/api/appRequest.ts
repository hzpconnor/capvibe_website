import { useExtraAppConfig } from '@/store/appConfig'
import { useAppToken } from '@/client/store/appToken'

import Axios from 'axios'

const appConfig = useExtraAppConfig()
const { token } = useAppToken()

export const request = Axios.create({
  baseURL: appConfig.javaServerUrl,
})

request.interceptors.request.use((config) => {
  if (token.value) {
    // console.log('token.value', token.value)
    config.headers.Authorization = `Bearer ${token.value}`
  }

  return config
})

request.interceptors.response.use((response) => {
  const responseData = response.data as ResponseData

  if (responseData.code >= 400) {
    const error = new Error(responseData.text)
    error.name = 'ServerError'
    throw error
  }

  return response
}, (error) => {
  const responseData = error.response.data as ResponseData

  if (responseData.code >= 400) {
    const error = new Error(responseData.text)
    error.name = 'ServerError'
    return Promise.reject(error)
  }

  return Promise.reject(error)
})
