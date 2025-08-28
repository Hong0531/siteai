import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authApi } from '../services/authApi'
import { handleApiError } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const isAuthenticated = ref(false)

  // 토큰 유효성 검증
  const validateToken = async () => {
    if (!token.value) return false

    try {
      const response = await authApi.getProfile()
      user.value = response.user
      // 토큰이 유효하면 인증 상태 유지
      isAuthenticated.value = true
      return true
    } catch (err) {
      // 토큰이 유효하지 않으면 인증 상태만 false로 설정 (스토리지는 유지)
      console.error('Token validation failed:', err)
      isAuthenticated.value = false
      return false
    }
  }

  // 인증 상태 초기화
  const clearAuthState = async () => {
    user.value = null
    token.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    localStorage.removeItem('rememberMe')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('authToken')
    sessionStorage.removeItem('user')
  }

  // 초기화 시 토큰 복원 및 검증
  const restore = async () => {
    const rememberMe = localStorage.getItem('rememberMe') === 'true'

    // 로그인 유지가 체크된 경우에만 로컬스토리지에서 복원
    if (rememberMe) {
      const savedToken = localStorage.getItem('token') || localStorage.getItem('authToken')
      const savedUser = localStorage.getItem('user')

      if (savedToken && savedUser) {
        try {
          token.value = savedToken
          user.value = JSON.parse(savedUser)
          // 즉시 인증 상태를 true로 설정 (새로고침 시 로그인 상태 유지)
          isAuthenticated.value = true

          // 백그라운드에서 토큰 유효성 검증
          setTimeout(() => {
            validateToken().catch(e => {
              console.error('Background token validation error:', e)
              // 백그라운드 검증 실패 시에도 상태는 유지 (사용자 경험 개선)
            })
          }, 100)
        } catch (e) {
          console.error('Failed to restore auth state:', e)
          // 복원 실패 시에도 상태를 초기화하지 않음 (사용자 경험 개선)
        }
      }
    } else {
      // 로그인 유지가 체크되지 않은 경우 세션스토리지만 확인
      const sessionToken = sessionStorage.getItem('token') || sessionStorage.getItem('authToken')
      const sessionUser = sessionStorage.getItem('user')

      if (sessionToken && sessionUser) {
        try {
          token.value = sessionToken
          user.value = JSON.parse(sessionUser)
          // 즉시 인증 상태를 true로 설정 (새로고침 시 로그인 상태 유지)
          isAuthenticated.value = true

          // 백그라운드에서 토큰 유효성 검증
          setTimeout(() => {
            validateToken().catch(e => {
              console.error('Background token validation error:', e)
              // 백그라운드 검증 실패 시에도 상태는 유지 (사용자 경험 개선)
            })
          }, 100)
        } catch (e) {
          console.error('Failed to restore auth state:', e)
          // 복원 실패 시에도 상태를 초기화하지 않음 (사용자 경험 개선)
        }
      }
    }
  }

  // 로그인
  async function login(email, password, rememberMe = false) {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.login(email, password)

      user.value = response.user
      token.value = response.token
      isAuthenticated.value = true

      // 로그인 유지 여부에 따라 저장 위치 결정
      if (rememberMe) {
        localStorage.setItem('token', token.value)
        localStorage.setItem('authToken', token.value)
        localStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('rememberMe', 'true')
      } else {
        sessionStorage.setItem('token', token.value)
        sessionStorage.setItem('authToken', token.value)
        sessionStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('rememberMe', 'false')
      }

      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // 회원가입
  async function signup(email, password, name, phone = null) {
    loading.value = true
    error.value = null

    try {
      const userData = { email, password, name }
      if (phone) userData.phone = phone

      const response = await authApi.signup(userData)

      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // 로그아웃
  async function logout() {
    loading.value = true
    try {
      if (token.value) {
        // 서버 로그아웃 실패해도 클라이언트 상태는 반드시 정리
        await authApi.logout().catch(() => {})
      }
      return true
    } catch (err) {
      error.value = handleApiError(err)
      return false
    } finally {
      // 로컬 상태 및 스토리지 정리 (항상 수행)
      await clearAuthState()
      loading.value = false
    }
  }

  // 프로필 정보 가져오기
  async function fetchProfile() {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.getProfile()
      user.value = response.user

      // 현재 저장 위치에 맞춰 업데이트
      const rememberMe = localStorage.getItem('rememberMe') === 'true'
      if (rememberMe) {
        localStorage.setItem('user', JSON.stringify(response.user))
      } else {
        sessionStorage.setItem('user', JSON.stringify(response.user))
      }

      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // 프로필 업데이트
  async function updateProfile(profileData) {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.updateProfile(profileData)
      user.value = response.user

      // 현재 저장 위치에 맞춰 업데이트
      const rememberMe = localStorage.getItem('rememberMe') === 'true'
      if (rememberMe) {
        localStorage.setItem('user', JSON.stringify(response.user))
      } else {
        sessionStorage.setItem('user', JSON.stringify(response.user))
      }

      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // 프로필 사진 업로드
  async function uploadAvatar(avatarFile) {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.uploadAvatar(avatarFile)
      loading.value = false
      return response
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      throw err
    }
  }

  // 비밀번호 변경
  async function changePassword(currentPassword, newPassword) {
    loading.value = true
    error.value = null

    try {
      await authApi.changePassword({ currentPassword, newPassword })
      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // 비밀번호 찾기
  async function forgotPassword(email) {
    loading.value = true
    error.value = null

    try {
      await authApi.forgotPassword(email)
      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // Google 로그인 - 미구현
  async function googleLogin(googleToken, rememberMe = false) {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.googleLogin(googleToken)

      user.value = response.user
      token.value = response.token
      isAuthenticated.value = true

      // 로그인 유지 여부에 따라 저장 위치 결정
      if (rememberMe) {
        localStorage.setItem('token', token.value)
        localStorage.setItem('authToken', token.value)
        localStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('rememberMe', 'true')
      } else {
        sessionStorage.setItem('token', token.value)
        sessionStorage.setItem('authToken', token.value)
        sessionStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('rememberMe', 'false')
      }

      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // Facebook 로그인 - 미구현
  async function facebookLogin(facebookToken, rememberMe = false) {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.facebookLogin(facebookToken)

      user.value = response.user
      token.value = response.token
      isAuthenticated.value = true

      // 로그인 유지 여부에 따라 저장 위치 결정
      if (rememberMe) {
        localStorage.setItem('token', token.value)
        localStorage.setItem('authToken', token.value)
        localStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('rememberMe', 'true')
      } else {
        sessionStorage.setItem('token', token.value)
        sessionStorage.setItem('authToken', token.value)
        sessionStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('rememberMe', 'false')
      }

      loading.value = false
      return true
    } catch (err) {
      error.value = handleApiError(err)
      loading.value = false
      return false
    }
  }

  // 초기화 - App.vue에서 수동으로 호출

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    signup,
    logout,
    fetchProfile,
    updateProfile,
    uploadAvatar,
    changePassword,
    forgotPassword,
    googleLogin,
    facebookLogin,
    restore,
    validateToken,
    clearAuthState
  }
})
