import api from './api'

// 분석/통계 관련 API
export const analyticsApi = {
  // 대시보드 통계 요약
  getDashboardStats: async () => {
    const response = await api.get('/analytics/dashboard')
    return response.data
  },

  // 프로젝트별 방문자 통계
  getProjectVisitors: async (projectId, period = '30d') => {
    const response = await api.get(`/analytics/projects/${projectId}/visitors`, {
      params: { period }
    })
    return response.data
  },

  // 전체 프로젝트 통계
  getProjectsStats: async (period = '30d') => {
    const response = await api.get('/analytics/projects', {
      params: { period }
    })
    return response.data
  },

  // AI 사용 통계
  getAiUsageStats: async (period = '30d') => {
    const response = await api.get('/analytics/ai-usage', {
      params: { period }
    })
    return response.data
  },

  // 사용자 활동 로그
  getUserActivity: async (period = '30d') => {
    const response = await api.get('/analytics/user-activity', {
      params: { period }
    })
    return response.data
  },

  // 사이트 성과 분석
  getSitePerformance: async (projectId, period = '30d') => {
    const response = await api.get(`/analytics/sites/${projectId}/performance`, {
      params: { period }
    })
    return response.data
  },

  // 트래픽 소스 분석
  getTrafficSources: async (projectId, period = '30d') => {
    const response = await api.get(`/analytics/sites/${projectId}/traffic-sources`, {
      params: { period }
    })
    return response.data
  },

  // 사용자 행동 분석
  getUserBehavior: async (projectId, period = '30d') => {
    const response = await api.get(`/analytics/sites/${projectId}/user-behavior`, {
      params: { period }
    })
    return response.data
  }
} 