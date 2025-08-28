import axios from 'axios'

// 프록시를 통해 백엔드로 전달 (/api ⇒ 6010)
const serverBaseURL = '/api'

const aiClient = axios.create({
  baseURL: `${serverBaseURL}/ai`,
  headers: { 'Content-Type': 'application/json' }
})

// 요청 인터셉터 (토큰 자동 추가)
aiClient.interceptors.request.use(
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
aiClient.interceptors.response.use(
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

export const aiApi = {
  // AI 모델 상태
  getStatus: async () => {
    const res = await aiClient.get('/status')
    return res.data
  },

  // HTML 생성/수정
  generate: async ({ prompt, model }) => {
    // model 객체에서 value만 추출
    const modelValue = typeof model === 'object' && model !== null ? model.value : model
    const res = await aiClient.post('/generate', { prompt, model: modelValue })
    return res.data
  }
}

export default aiApi


