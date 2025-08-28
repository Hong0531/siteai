import axios from 'axios'

// API 기본 설정
const api = axios.create({
  baseURL: `${import.meta.env.VITE_SERVER_URL || 'http://localhost:6010'}/api`,  // 환경 변수에서 SERVER_URL 가져오기
  headers: {
    'Content-Type': 'application/json'
  }
})

// 요청 인터셉터 (토큰 자동 추가)
api.interceptors.request.use(
  (config) => {
    // 로컬스토리지와 세션스토리지에서 토큰 확인
    let token = localStorage.getItem('token')
    if (!token) {
      token = sessionStorage.getItem('token')
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 응답 인터셉터 (에러 처리)
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // 401 에러 시 스토리지만 정리하고 강제 리다이렉트는 하지 않음
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('rememberMe')
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')
      // 강제 리다이렉트 제거 - 라우터 가드에서 처리하도록 함
      console.log('401 에러 발생, 스토리지 정리 완료')
    }
    return Promise.reject(error)
  }
)

// 공통 에러 처리 함수
export const handleApiError = (error) => {
  if (error.response) {
    // 서버 응답이 있는 경우
    return error.response.data?.message || '서버 오류가 발생했습니다.'
  } else if (error.request) {
    // 요청은 보냈지만 응답을 받지 못한 경우
    return '서버에 연결할 수 없습니다.'
  } else {
    // 요청 자체를 보내지 못한 경우
    return '요청을 처리할 수 없습니다.'
  }
}

export default api
