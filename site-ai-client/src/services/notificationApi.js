import api from './api'

// 알림 관련 API 서비스
export const notificationApi = {
  // 알림 목록 조회
  async getNotifications(params = {}) {
    try {
      const response = await api.get('/notifications', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 알림 상세 조회
  async getNotification(id) {
    try {
      const response = await api.get(`/notifications/${id}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 알림 읽음 처리
  async markAsRead(id) {
    try {
      const response = await api.put(`/notifications/${id}/read`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 모든 알림 읽음 처리
  async markAllAsRead() {
    try {
      const response = await api.put('/notifications/read-all')
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 알림 삭제
  async deleteNotification(id) {
    try {
      const response = await api.delete(`/notifications/${id}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 알림 설정 조회
  async getNotificationSettings() {
    try {
      const response = await api.get('/notifications/settings')
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 알림 설정 업데이트
  async updateNotificationSettings(settings) {
    try {
      const response = await api.put('/notifications/settings', settings)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // 실시간 알림 구독 (WebSocket)
  subscribeToNotifications(callback) {
    // TODO: 백엔드 팀원이 WebSocket 구현
    // 예시: socket.on('notification', callback)
    console.log('WebSocket 알림 구독 - 백엔드 구현 필요')
  },

  // 알림 구독 해제
  unsubscribeFromNotifications() {
    // TODO: 백엔드 팀원이 WebSocket 구현
    console.log('WebSocket 알림 구독 해제 - 백엔드 구현 필요')
  }
} 