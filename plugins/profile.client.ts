import { useAppUser } from '@/store/appUser'

export default defineNuxtPlugin(async (nuxtApp) => {
  const { getProfile } = await import('@/client/api/profile')
  const { userProfile } = useAppUser()

  try {
    userProfile.value = await getProfile()
  }
  catch (error) {
    // nothing
  }
})
