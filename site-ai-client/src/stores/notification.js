import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { notificationApi } from '../services/notificationApi'
import { NOTIFICATIONS_PLACEHOLDER } from '@/constants/placeholders'
import { handleApiError } from '../services/api'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref(NOTIFICATIONS_PLACEHOLDER) // TODO: replace with API

  // 읽지 않은 알림 개수
  const unreadCount = computed(() => {
    return notifications.value.filter(notification => !notification.isRead).length
  })

  // 알림 추가 (로컬 상태 업데이트용)
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date(),
      isRead: false,
      ...notification
    }
    notifications.value.unshift(newNotification)
  }

  // 알림 목록 가져오기
  const fetchNotifications = async (params = {}) => {
    try {
      // TODO: 실제 API로 교체 필요
      // const response = await notificationApi.getNotifications(params)
      // notifications.value = response.data || []
      
      // 임시: 더미 데이터 유지
      console.log('알림 목록 조회 - 백엔드 API 연동 필요')
      return true
    } catch (error) {
      console.error('알림 목록 조회 실패:', error)
      return false
    }
  }

  // 알림 읽음 처리
  const markAsRead = async (id) => {
    try {
      // TODO: 실제 API로 교체 필요
      // await notificationApi.markAsRead(id)
      
      // 임시: 로컬 상태 업데이트
      const notification = notifications.value.find(n => n.id === id)
      if (notification) {
        notification.isRead = true
      }
      
      return true
    } catch (error) {
      console.error('알림 읽음 처리 실패:', error)
      return false
    }
  }

  // 모든 알림 읽음 처리
  const markAllAsRead = async () => {
    try {
      // TODO: 실제 API로 교체 필요
      // await notificationApi.markAllAsRead()
      
      // 임시: 로컬 상태 업데이트
      notifications.value.forEach(notification => {
        notification.isRead = true
      })
      
      return true
    } catch (error) {
      console.error('모든 알림 읽음 처리 실패:', error)
      return false
    }
  }

  // 알림 삭제
  const removeNotification = async (id) => {
    try {
      // TODO: 실제 API로 교체 필요
      // await notificationApi.deleteNotification(id)
      
      // 임시: 로컬 상태 업데이트
      const index = notifications.value.findIndex(n => n.id === id)
      if (index > -1) {
        notifications.value.splice(index, 1)
      }
      
      return true
    } catch (error) {
      console.error('알림 삭제 실패:', error)
      return false
    }
  }

  // 알림 타입별 색상
  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'positive'
      case 'warning': return 'warning'
      case 'error': return 'negative'
      case 'info': return 'info'
      default: return 'primary'
    }
  }

  // 시간 포맷팅
  const formatTime = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 1) return '방금 전'
    if (minutes < 60) return `${minutes}분 전`
    if (hours < 24) return `${hours}시간 전`
    if (days < 7) return `${days}일 전`
    return timestamp.toLocaleDateString()
  }

  return {
    notifications,
    unreadCount,
    addNotification,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
    getNotificationColor,
    formatTime
  }
}) 