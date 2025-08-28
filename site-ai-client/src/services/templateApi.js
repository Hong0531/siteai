import api from './api'

// 템플릿 관련 API
export const templateApi = {
  // 템플릿 목록 조회
  getTemplates: async (params = {}) => {
    const response = await api.get('/templates', { params })
    return response.data
  },

  // 템플릿 상세 조회
  getTemplate: async (templateId) => {
    const response = await api.get(`/templates/${templateId}`)
    return response.data
  },

  // 템플릿 미리보기
  previewTemplate: async (templateId) => {
    const response = await api.get(`/templates/${templateId}/preview`)
    return response.data
  },

  // 템플릿 사용 (프로젝트 생성)
  useTemplate: async (templateId, projectData) => {
    const response = await api.post(`/templates/${templateId}/use`, projectData)
    return response.data
  },

  // 즐겨찾기 추가/제거
  toggleFavorite: async (templateId) => {
    const response = await api.post(`/templates/${templateId}/favorite`)
    return response.data
  },

  // 즐겨찾기 목록 조회
  getFavorites: async () => {
    const response = await api.get('/templates/favorites')
    return response.data
  },

  // 템플릿 카테고리별 조회
  getTemplatesByCategory: async (category) => {
    const response = await api.get(`/templates/category/${category}`)
    return response.data
  },

  // 인기 템플릿 조회
  getPopularTemplates: async (limit = 10) => {
    const response = await api.get('/templates/popular', { params: { limit } })
    return response.data
  }
} 