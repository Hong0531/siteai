import api from './api'

export const likesApi = {
  // 템플릿 좋아요 추가/제거
  toggleTemplateLike: async (templateId) => {
    try {
      const response = await api.post(`/likes/template/${templateId}`)
      return response.data
    } catch (error) {
      console.error('템플릿 좋아요 토글 실패:', error)
      throw error
    }
  },

  // 사용자의 템플릿 좋아요 상태 확인
  getTemplateLikeStatus: async (templateId) => {
    try {
      const response = await api.get(`/likes/template/${templateId}/status`)
      return response.data
    } catch (error) {
      console.error('템플릿 좋아요 상태 확인 실패:', error)
      throw error
    }
  }
}
