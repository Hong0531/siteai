import axios from 'axios'

const serverBaseURL = '/api'

const codingClient = axios.create({
  baseURL: `${serverBaseURL}/coding`,
  headers: { 'Content-Type': 'application/json' }
})

// 요청 인터셉터 (토큰 자동 추가)
codingClient.interceptors.request.use(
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
codingClient.interceptors.response.use(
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

export const codingApi = {
  update: async (code) => {
    const res = await codingClient.post('/update', { code })
    return res.data
  },

  view: async () => {
    const res = await codingClient.get('/view')
    return res.data
  },

  reset: async () => {
    const res = await codingClient.delete('/reset')
    return res.data
  },

  // 렌더된 HTML 직접 보기 URL 반환
  renderUrl: () => `${serverBaseURL}/coding`
}

export default codingApi


