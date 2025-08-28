<template>
  <q-page class="notifications-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-info">
          <h1 class="page-title">알림</h1>
          <p class="page-subtitle">모든 알림을 확인하고 관리하세요</p>
        </div>
        <div class="header-actions">
          <q-btn 
            class="doneAll-btn" 
            icon="done_all" 
            label="모두 읽음 처리" 
            @click="markAllAsRead"
            :loading="loading"
          />
        </div>
      </div>
    </div>

    <!-- 알림 목록 -->
    <div class="notifications-content">
      <q-card class="notifications-card">
        <q-card-section class="q-pa-none">
          <template v-if="notificationStore.notifications.length > 0">
            <q-list separator>
              <q-item 
                v-for="notification in notificationStore.notifications" 
                :key="notification.id"
                :class="{ 'unread': !notification.isRead }"
                class="notification-item"
                @click="markAsRead(notification.id)"
              >
                <q-item-section avatar>
                  <q-icon 
                    :name="notification.icon" 
                    :color="notificationStore.getNotificationColor(notification.type)"
                    size="sm"
                  />
                </q-item-section>
                
                <q-item-section>
                  <div class="notification-content">
                    <span class="notification-title">{{ notification.title }}</span>
                    <span class="notification-message">{{ notification.message }}</span>
                    <span class="notification-time">{{ notificationStore.formatTime(notification.timestamp) }}</span>
                  </div>
                </q-item-section>
                
                <q-item-section side>
                  <div class="notification-actions">
                    <q-btn 
                      flat 
                      round 
                      icon="close" 
                      size="sm" 
                      @click.stop="removeNotification(notification.id)"
                      class="remove-btn"
                    >
                      <q-tooltip>알림 삭제</q-tooltip>
                    </q-btn>
                  </div>
                </q-item-section>
              </q-item>
            </q-list>
          </template>
          
          <div v-else class="no-notifications">
            <q-icon name="notifications_none" size="80px" color="grey-5" />
            <h3>알림이 없습니다</h3>
            <p>새로운 알림이 도착하면 여기에 표시됩니다.</p>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue'
import { useNotificationStore } from '@/stores/notification'
import { useQuasar } from 'quasar'

export default defineComponent({
  name: 'NotificationsPage',
  
  setup() {
    const $q = useQuasar()
    const notificationStore = useNotificationStore()
    const loading = ref(false)

    const markAsRead = async (id) => {
      const success = await notificationStore.markAsRead(id)
      if (success) {
        $q.notify({
          type: 'positive',
          message: '알림을 읽음 처리했습니다.',
          position: 'top'
        })
      } else {
        $q.notify({
          type: 'negative',
          message: '알림 읽음 처리에 실패했습니다.',
          position: 'top'
        })
      }
    }

    const markAllAsRead = async () => {
      loading.value = true
      
      try {
        const success = await notificationStore.markAllAsRead()
        loading.value = false
        
        if (success) {
          $q.notify({
            type: 'positive',
            message: '모든 알림을 읽음 처리했습니다.',
            position: 'top'
          })
        } else {
          $q.notify({
            type: 'negative',
            message: '알림 읽음 처리에 실패했습니다.',
            position: 'top'
          })
        }
      } catch (error) {
        loading.value = false
        $q.notify({
          type: 'negative',
          message: '오류가 발생했습니다.',
          position: 'top'
        })
      }
    }

    const removeNotification = async (id) => {
      $q.dialog({
        title: '알림 삭제',
        message: '이 알림을 삭제하시겠습니까?',
        cancel: true,
        persistent: true
      }).onOk(async () => {
        const success = await notificationStore.removeNotification(id)
        if (success) {
          $q.notify({
            type: 'positive',
            message: '알림이 삭제되었습니다.',
            position: 'top'
          })
        } else {
          $q.notify({
            type: 'negative',
            message: '알림 삭제에 실패했습니다.',
            position: 'top'
          })
        }
      })
    }

    onMounted(async () => {
      // 페이지 접속 시 준비중 안내 메시지 표시
      $q.notify({
        type: 'warning',
        message: '준비중인 서비스입니다.',
        position: 'top',
        icon:"warning",
        timeout: 3000
      })
      // 기존 알림 목록 로딩은 주석 처리 또는 필요시 유지
      // await notificationStore.fetchNotifications()
    })

    return {
      notificationStore,
      loading,
      markAsRead,
      markAllAsRead,
      removeNotification
    }
  }
})
</script>

<style lang="scss" scoped>
// 전역 다크모드 스타일
.body--light {
  background: rgba(255, 255, 255, 0.95);
  color: #2c3e50;
}

.body--dark {
  background: rgba(30, 30, 30, 0.95);
  color: #ecf0f1;

  // 전역 카드 스타일
  .q-card {
    background: rgba(45, 45, 45, 0.95) !important;
    color: #ecf0f1 !important;
  }

  .q-avatar{
    color: lightgray;
  }
  
  // 전역 입력 필드 스타일
  .q-field--outlined .q-field__control {
    background: rgba(60, 60, 60, 0.8);
    color: #ecf0f1;
  }
  
  .q-field--outlined .q-field__control:before {
    border-color: rgba(255, 255, 255, 0.3);
  }
  
  .q-field--outlined .q-field__control:hover:before {
    border-color: rgba(255, 255, 255, 0.5);
  }
  
  .q-field--outlined.q-field--focused .q-field__control:before {
    border-color: #77ACF1;
  }
  
  // 전역 버튼 스타일
  .q-btn--outline {
    border-color: rgba(255, 255, 255, 0.3);
    color: #ecf0f1;
    
    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }
  
  // 전역 텍스트 색상
  h1, h2, h3, h4, h5, h6 {
    color: #ecf0f1;
  }
  
  p {
    color: rgba(236, 240, 241, 0.8);
  }
  
  // 전역 아이콘 색상
  .q-icon {
    color: #ecf0f1;
  }
  
  // 전역 구분선 스타일
  .q-separator {
    background: rgba(255, 255, 255, 0.2);
  }
  
  // 전역 리스트 아이템 스타일
  .q-item {
    color: #ecf0f1;
    
    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }
  
  // 전역 메뉴 스타일
  .q-menu {
    background: rgba(45, 45, 45, 0.95);
    color: #ecf0f1;
  }
  
  // 전역 다이얼로그 스타일
  .q-dialog__inner {
    .q-card {
      background: rgba(45, 45, 45, 0.95);
      color: #ecf0f1;
    }
  }
  
  // 전역 테이블 스타일
  .q-table {
    background: rgba(45, 45, 45, 0.95);
    color: #ecf0f1;
    
    .q-table__top {
      background: rgba(60, 60, 60, 0.8);
    }
    
    .q-table__bottom {
      background: rgba(60, 60, 60, 0.8);
    }
    
    tbody tr:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }
  
  // 전역 탭 스타일
  .q-tabs {
    background: rgba(45, 45, 45, 0.95);
    
    .q-tab {
      color: rgba(236, 240, 241, 0.7);
      
      &--active {
        color: #77ACF1;
      }
    }
  }
  
  // 전역 스피너 색상
  .q-spinner {
    color: #77ACF1;
  }
}

// 부드러운 전환 효과
* {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

// 스크롤바 다크모드 스타일
.body--dark {
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: rgba(60, 60, 60, 0.3);
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb {
    background: rgba(119, 172, 241, 0.6);
    border-radius: 4px;
    
    &:hover {
      background: rgba(119, 172, 241, 0.8);
    }
  }
}

.notifications-page {
  background: #fff;
  min-height: 100vh;
  padding: 20px;
  margin-bottom: 50px;
}

.page-header {
  margin-bottom: 30px;
}

.header-content {
  background: linear-gradient(90deg ,#fff 0%, rgb(119, 172, 241, 0.2) 4%, rgb(119, 172, 241, 0.5) 20% , rgb(119, 172, 241, 0.2) 96%, #fff 100%);
  backdrop-filter: blur(10px);
  padding: 30px 50px 30px 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-info {
  color: rgb(0, 0, 0);
}

.page-title {
  font-size: 40px;
  font-weight: 700;
  margin: 0;
}

.page-subtitle {
  font-size: 16px;
  margin-bottom: 10px;
}

.doneAll-btn{
  background-color: rgb(4, 0, 154, 0.7);
  color:#fff;
  margin-right:30px;
}

.notifications-content {
  max-width: 98%;
  margin: 0 auto;
  padding: 0 20px;
}

.notifications-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.notification-item {
  display: flex !important;
  padding: 20px;
  transition: all 0.3s ease;
  border-bottom: 1px solid #f0f0f0;
  align-items: center;
  
  &:hover {
    background-color: #dadada;
  }
  
  &.unread {
    background-color: #e3f2fd;
    border-left: 4px solid rgb(119, 172, 241);
    
    &:hover {
      background-color: #bbdefb;
    }
  }
  
  &:first-child {
    border-top: none;
    border-radius: 10px 10px 0 0;

    &:hover {
      border-radius: 10px 10px 0 0;
    }
  }
  &:last-child {
    border-bottom: none;
    border-radius: 0 0 10px 10px;

    &:hover {
      border-radius: 0 0 10px 10px;
    }
  }
}

.notification-item .q-item-section {
  flex-direction: row;
  align-items: center;
  
  &:not([avatar]):not([side]) {
    flex: 1;
    display: flex;
    gap: 15px;
    
    .q-item__label {
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
}

.notification-content {
  display: flex;
  //align-items: center;
  gap: 20px;
  width: 100%;
}

.notification-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0;
  min-width: 200px;
  flex-shrink: 0;
}

.notification-message {
  color: #666;
  line-height: 1.5;
  margin: 0;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.notification-time {
  color: #999;
  font-size: 0.9rem;
  margin: 0;
  min-width: 120px;
  text-align: right;
  flex-shrink: 0;
}

.notification-actions {
  display: flex;
  gap: 8px;
}

.remove-btn {
  color: #999;
  
  &:hover {
    color: #f44336;
    background-color: rgba(244, 67, 54, 0.1);
  }
}

.no-notifications {
  text-align: center;
  padding: 80px 40px;
  color: #999;
  
  h3 {
    margin: 20px 0 10px 0;
    color: #666;
    font-weight: 500;
  }
  
  p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.5;
  }
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .notifications-content {
    padding: 0 15px;
  }
  
  .notification-item {
    padding: 15px;
  }
}

@media(max-width:480px){
  .header-info{
    text-align: left;
    margin-top:-25px;
    margin-left:-100px;
  }
  .page-title{
    font-size: 30px;
  }
  .page-subtitle{
    font-size: 15px;
  }
  .notification-content{
    display: flex;
    flex-direction: column;
    gap:0px;
    margin-left:-20px;
  }
  .notification-title{
    font-size: 18px;
    font-weight: 0;
    text-align: left;
  }
  .notification-message{
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .notification-time{
    text-align: left;
  }
  .no-notifications{
    h3{
      font-size: 30px;
    }
    p{
      font-size: 11px;
    }
  }
}

.body--dark{
  .notifications-page{
    background:transparent;
  }
  
  .page-header {
    background-color: rgb(176, 176, 176);

  }
  .header-content {
    color: rgb(0, 0, 0);
    backdrop-filter: blur(20px);
    padding: 30px 50px 30px 50px;
    background: linear-gradient(90deg ,rgb(255,255,255,0.1) 0%, rgb(119, 172, 241, 0.2) 4%, rgb(119, 172, 241, 0.5) 20% , rgb(119, 172, 241, 0.2) 96%, rgb(255,255,255,0.1)  100%);
  }
  .page-title{
    color:black;
  }
  .page-subtitle{
    color:black;
  }

 .notification-title{
    color: #cfcfcf;
  }
  
  .notification-message{
    color:#8b8b8b;
  }

  .notification-item{
    border-bottom: 1px solid #464646;
    
    &.unread{
      background-color:rgb(119, 172, 241,0.3);
      border-left: 4px solid rgb(119, 172, 241);

      &:hover {
        background-color: rgb(119, 172, 241,0.2);
      }
    }
    
    &:last-child {
      border-bottom: none;
      border-radius: 0 0 10px 10px;

      &:hover {
        background-color: #464646;
      }
    }
  }
}
</style> 