import { request } from './appRequest'
import type { UserProfile } from '@/types/api/profile'
import { LANGUAGE, SIGN_IN_METHOD } from '@/types/api/profile'

export async function getProfile() {
  const { data: responseData } = await request.get<ResponseData<UserProfile>>('/api/user/profile')
  responseData.data.language = LANGUAGE.ENGLISH
  responseData.data.signInMethod = SIGN_IN_METHOD.GOOGLE

  return responseData.data
}
