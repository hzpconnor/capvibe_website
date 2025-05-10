import { createGlobalState } from '@vueuse/core'
import type { UserProfile } from '@/client/api/profile'
import { getProfile, LANGUAGE, SIGN_IN_METHOD } from '@/client/api/profile'

const generateColorFromName = (name: string): string => {
  // Use a consistent hash function to generate numbers from the name
  const hash = name.split('').reduce((acc, char) => {
    const value = char.charCodeAt(0)
    return ((acc << 5) - acc) + value
  }, 0)

  // Generate HSL values for better color control
  const hue = Math.abs(hash % 360) // Full hue range
  const saturation = 65 + (hash % 20) // 65-85% saturation for vibrant but not too bright
  const lightness = 45 + (hash % 10) // 45-55% lightness for good contrast with text

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`
}

export const useAppUser = createGlobalState(() => {
  const userProfile = ref<UserProfile>({
    emailVerified: false,
    fullName: '',
    id: '',
    profileImageUrl: '',
    email: '',
    signInMethod: SIGN_IN_METHOD.GOOGLE,
    language: LANGUAGE.ENGLISH,
  })
  const avatarBgColor = computed(() => {
    return generateColorFromName(userProfile.value.fullName)
  })
  const isLoggedIn = computed(() => {
    return !!userProfile.value.id
  })

  const refreshUserProfile = async () => {
    userProfile.value = await getProfile()
  }

  return {
    userProfile,
    isLoggedIn,
    avatarBgColor,
    refreshUserProfile,
  }
})
