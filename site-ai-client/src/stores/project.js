import { defineStore } from 'pinia'
import { ref } from 'vue'
import { projectApi } from '../services/projectApi'
import { handleApiError } from '../services/api'
import { codingApi } from '@/services/codingApi'

export const useProjectStore = defineStore('project', () => {
  const projects = ref([])
  const currentProject = ref(null)
  const currentProjectId = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // 프로젝트 목록 조회
  async function fetchProjects(params = {}) {
    loading.value = true
    error.value = null
    try {
      const data = await projectApi.getProjects(params)
      projects.value = data.projects || []
      return true
    } catch (e) {
      // projects API 미구현 시에도 조용히 빈 배열 유지
      console.warn('fetchProjects 실패 또는 미구현: ', e)
      error.value = null
      projects.value = []
      return true
    } finally {
      loading.value = false
    }
  }

  // 프로젝트 상세 조회
  async function fetchProject(projectId) {
    loading.value = true
    error.value = null
    try {
      const data = await projectApi.getProject(projectId)
      currentProject.value = data.project
      currentProjectId.value = data.project?.id || projectId
      return true
    } catch (e) {
      error.value = handleApiError(e)
      return false
    } finally {
      loading.value = false
    }
  }

  // 프로젝트 생성
  async function createProject(projectData) {
    loading.value = true
    error.value = null
    try {
      const data = await projectApi.createProject(projectData)
      projects.value.unshift(data.project)
      currentProject.value = data.project
      currentProjectId.value = data.project?.id
      return data.project
    } catch (e) {
      error.value = handleApiError(e)
      return null
    } finally {
      loading.value = false
    }
  }

  // 프로젝트 수정
  async function updateProject(projectId, projectData) {
    loading.value = true
    error.value = null
    try {
      const data = await projectApi.updateProject(projectId, projectData)
      const index = projects.value.findIndex(p => p.id === projectId)
      if (index !== -1) {
        projects.value[index] = data.project
      }
      if (currentProject.value?.id === projectId) {
        currentProject.value = data.project
      }
      if (currentProjectId.value === projectId) {
        currentProjectId.value = data.project?.id || projectId
      }
      return data.project
    } catch (e) {
      error.value = handleApiError(e)
      return null
    } finally {
      loading.value = false
    }
  }

  // 프로젝트 삭제
  async function deleteProject(projectId) {
    loading.value = true
    error.value = null
    try {
      await projectApi.deleteProject(projectId)
      projects.value = projects.value.filter(p => p.id !== projectId)
      if (currentProject.value?.id === projectId) {
        currentProject.value = null
      }
      if (currentProjectId.value === projectId) {
        currentProjectId.value = null
      }
      return true
    } catch (e) {
      error.value = handleApiError(e)
      return false
    } finally {
      loading.value = false
    }
  }

  // 현재 편집 대상 프로젝트 설정
  function setCurrentProject(projectId) {
    currentProjectId.value = projectId
  }

  // 프로젝트 코드 로드
  async function loadCode(projectId) {
    try {
      console.log('loadCode 호출됨, projectId:', projectId)
      const res = await projectApi.getProjectCode(projectId)
      console.log('loadCode 응답:', res)
      return res.content || ''
    } catch (e) {
      console.error('loadCode 에러:', e)
      console.error('에러 응답:', e.response?.data)
      error.value = handleApiError(e)
      return ''
    }
  }

  // 프로젝트 코드 저장
  async function saveCode(projectId, code) {
    try {
      console.log('saveCode 호출됨, projectId:', projectId, 'code 길이:', code?.length)
      const res = await projectApi.saveProjectCode(projectId, code)
      console.log('saveCode 응답:', res)
      return res
    } catch (e) {
      console.error('saveCode 에러:', e)
      console.error('에러 응답:', e.response?.data)
      error.value = handleApiError(e)
      return null
    }
  }

  // 프로젝트 복제
  async function duplicateProject(projectId) {
    loading.value = true
    error.value = null
    try {
      const data = await projectApi.duplicateProject(projectId)
      projects.value.unshift(data.project)
      return data.project
    } catch (e) {
      error.value = handleApiError(e)
      return null
    } finally {
      loading.value = false
    }
  }

  // AI 사이트 생성
  async function generateSite(promptData) {
    loading.value = true
    error.value = null
    try {
      const data = await projectApi.generateSite(promptData)
      projects.value.unshift(data.project)
      return data.project
    } catch (e) {
      error.value = handleApiError(e)
      return null
    } finally {
      loading.value = false
    }
  }

  // 사이트 게시
  async function publishSite(projectId) {
    try {
      const data = await projectApi.publishSite(projectId)
      const index = projects.value.findIndex(p => p.id === projectId)
      if (index !== -1) {
        projects.value[index] = data.project
      }
      if (currentProject.value?.id === projectId) {
        currentProject.value = data.project
      }
      return data.project
    } catch (e) {
      error.value = handleApiError(e)
      return null
    }
  }

  // 사이트 다운로드
  async function downloadSite(projectId) {
    try {
      const blob = await projectApi.downloadSite(projectId)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `project-${projectId}.zip`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      return true
    } catch (e) {
      error.value = handleApiError(e)
      return false
    }
  }

  // 프로젝트 통계 조회
  async function fetchProjectStats(projectId) {
    try {
      const data = await projectApi.getProjectStats(projectId)
      return data.stats
    } catch (e) {
      error.value = handleApiError(e)
      return null
    }
  }

  // 프로젝트 검색
  function searchProjects(query) {
    if (!query) return projects.value
    return projects.value.filter(project => 
      project.name.toLowerCase().includes(query.toLowerCase()) ||
      project.description?.toLowerCase().includes(query.toLowerCase())
    )
  }

  return {
    projects,
    currentProject,
    currentProjectId,
    loading,
    error,
    fetchProjects,
    fetchProject,
    createProject,
    updateProject,
    deleteProject,
    duplicateProject,
    generateSite,
    publishSite,
    downloadSite,
    fetchProjectStats,
    searchProjects,
    setCurrentProject,
    loadCode,
    saveCode
  }
}) 