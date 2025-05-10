import { request } from './appRequest'

export enum SIGN_IN_METHOD {
  GOOGLE = 'GOOGLE',
  EMAIL_LOGIN = 'EMAIL_LOGIN',
}

export enum LANGUAGE {
  ENGLISH = 'ENGLISH',
}

export interface UserProfile {
  emailVerified: boolean
  fullName: string
  id: string
  profileImageUrl: string
  email: string
  signInMethod: SIGN_IN_METHOD
  language: LANGUAGE
}

export async function getProfile() {
  const { data: responseData } = await request.get<ResponseData<UserProfile>>('/api/user/profile')
  responseData.data.language = LANGUAGE.ENGLISH
  responseData.data.signInMethod = SIGN_IN_METHOD.GOOGLE

  return responseData.data
}
