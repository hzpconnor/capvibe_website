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
