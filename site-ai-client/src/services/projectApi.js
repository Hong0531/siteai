import api from './api'

// 프로젝트 관련 API
export const projectApi = {
  // 프로젝트 목록 조회
  getProjects: async (params = {}) => {
    try {
      const response = await api.get('/projects', { params })
      const data = Array.isArray(response.data) ? response.data : []
      return { projects: data }
    } catch (e) {
      if (e.response?.status === 404) {
        // 서버에 프로젝트 API가 없을 때 빈 목록로 대체
        return { projects: [] }
      }
      throw e
    }
  },

  // 프로젝트 상세 조회
  getProject: async (projectId) => {
    const response = await api.get(`/projects/${projectId}`)
    return { project: response.data }
  },

  // 프로젝트 생성
  createProject: async (projectData) => {
    const response = await api.post('/projects', projectData)
    return { project: response.data }
  },

  // 프로젝트 수정
  updateProject: async (projectId, projectData) => {
    const response = await api.put(`/projects/${projectId}`, projectData)
    return { project: response.data }
  },

  // 프로젝트 삭제
  deleteProject: async (projectId) => {
    const response = await api.delete(`/projects/${projectId}`)
    return response.data
  },

  // 프로젝트 복제
  duplicateProject: async (projectId) => {
    const response = await api.post(`/projects/${projectId}/duplicate`)
    return { project: response.data }
  },

  // AI 사이트 생성
  generateSite: async (promptData) => {
    const response = await api.post('/projects/generate', promptData)
    return response.data
  },

  // 사이트 게시
  publishSite: async (projectId) => {
    const response = await api.post(`/projects/${projectId}/publish`)
    return { project: response.data }
  },

  // 사이트 다운로드
  downloadSite: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/download`, {
      responseType: 'blob'
    })
    return response.data
  },

  // 프로젝트 통계
  getProjectStats: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/stats`)
    return { stats: response.data }
  },

  // 프로젝트 HTML 코드 조회
  getProjectCode: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/code`)
    return response.data
  },

  // 프로젝트 HTML 코드 저장
  saveProjectCode: async (projectId, code) => {
    const response = await api.put(`/projects/${projectId}/code`, { content: code })
    return response.data
  }
} 