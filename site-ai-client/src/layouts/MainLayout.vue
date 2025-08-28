<template>
  <q-layout view="lHh Lpr lff" class="main-layout">
    <!-- 헤더 -->
    <q-header class="header-gradient">
      <q-toolbar class="toolbar-modern">
        <q-btn
          v-if="auth.isAuthenticated"
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
          class="menu-btn"
        />

        <q-toolbar-title class="app-title">
          <router-link to="/" class="title-container" aria-label="Go to home" role="link" @click="leftDrawerOpen = false">
            <span class="title-text">Siteai</span>
          </router-link>
        </q-toolbar-title>

        <div class="header-actions">
          <!-- 알림 버튼과 메뉴 -->
          <div class="notification-container">
            <q-btn flat round icon="notifications" class="action-btn noti-btn" @click="toggleNotifications">
              <q-badge color="red" floating>{{ notificationStore.unreadCount }}</q-badge>
            </q-btn>

            <q-dialog v-model="showNotifications" class="notification-dialog">
              <q-card class="notification-card">
                <div class="notification-header">
                <div class="notification-title">알림</div>
                <q-btn flat round icon="done_all" size="sm" @click="markAllAsRead" v-close-popup class="mark-all-read-btn">
                  <q-tooltip>모두 읽음 처리</q-tooltip>
                </q-btn>
              </div>
              <q-separator />
              <div class="notification-list">
                <template v-if="notificationStore.notifications.length > 0">
                  <q-item
                    v-for="notification in notificationStore.notifications"
                    :key="notification.id"
                    clickable
                    @click="markAsRead(notification.id)"
                    :class="{ 'unread': !notification.isRead }"
                    class="notification-item"
                  >
                    <q-item-section avatar>
                      <q-icon
                        :name="notification.icon"
                        :color="notificationStore.getNotificationColor(notification.type)"
                        size="sm"
                      />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label class="notification-title-text">{{ notification.title }}</q-item-label>
                      <q-item-label caption class="notification-message">{{ notification.message }}</q-item-label>
                      <q-item-label caption class="notification-time">{{ notificationStore.formatTime(notification.timestamp) }}</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-btn
                        flat
                        round
                        icon="close"
                        size="xs"
                        @click.stop="removeNotification(notification.id)"
                        class="remove-notification-btn"
                      >
                        <q-tooltip>알림 삭제</q-tooltip>
                      </q-btn>
                    </q-item-section>
                  </q-item>
                </template>
                <div v-else class="no-notifications">
                  <q-icon name="notifications_none" size="48px" color="grey-5" />
                  <p>새로운 알림이 없습니다</p>
                </div>
              </div>
              <q-separator />
                              <div class="notification-footer">
                  <q-btn flat label="모든 알림 보기" @click="navigateTo('/notifications')" class="view-all-btn" />
                </div>
                </q-card>
            </q-dialog>
          </div>
          <template v-if="auth.isAuthenticated">
            <q-btn flat round class="action-btn profile-btn">
              <q-avatar size="32px" color="black" text-color="white">
                <img 
                  v-if="auth.user?.avatar" 
                  :src="getAvatarUrl(auth.user.avatar)" 
                  @error="handleAvatarError"
                  alt="프로필 사진"
                />
                <q-icon v-else name="account_circle" />
              </q-avatar>
              <q-menu :offset="[0, 8]">
                <q-list style="min-width:150px">
                  <q-item clickable v-close-popup @click="navigateTo('/profile')">
                    <q-item-section avatar><q-icon name="person" /></q-item-section>
                    <q-item-section>프로필</q-item-section>
                  </q-item>
                  <q-separator />
                  <q-item clickable v-close-popup @click="handleLogout">
                    <q-item-section avatar><q-icon name="logout" /></q-item-section>
                    <q-item-section>로그아웃</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <span v-if="auth.user?.name" class="user-name">
              {{ auth.user.name }}
            </span>
          </template>
          <template v-else>
            <q-btn flat label="로그인" @click="navigateTo('/signin')" class="action-btn" />
            <q-btn flat label="회원가입" @click="navigateTo('/signup')" class="action-btn signUp-btn" />
          </template>
        </div>
      </q-toolbar>
    </q-header>

    <!-- 사이드바 -->
    <q-drawer
      v-model="leftDrawerOpen"
      bordered
      elevated="false"
      class="sidebar-modern"
    >
      <q-list class="sidebar-menu">
        <q-item-label header class="menu-section-title">
          메인 메뉴
        </q-item-label>

        <q-item clickable v-ripple @click="navigateTo('/')" class="menu-item" active-class="menu-item-active">
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>대시보드</q-item-section>
        </q-item>

        <!-- 로그인한 사용자에게만 표시되는 메뉴 -->
        <template v-if="auth.isAuthenticated">
          <q-item clickable v-ripple @click="navigateTo('/create')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="add_circle" />
            </q-item-section>
            <q-item-section>사이트 생성</q-item-section>
          </q-item>

          <q-item clickable v-ripple @click="navigateTo('/templates')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="content_copy" />
            </q-item-section>
            <q-item-section>템플릿</q-item-section>
          </q-item>

          <q-separator class="menu-separator" />

          <q-item-label header class="menu-section-title">
            관리
          </q-item-label>

          <q-item clickable v-ripple @click="navigateTo('/projects')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="folder" />
            </q-item-section>
            <q-item-section>프로젝트</q-item-section>
          </q-item>

          <!--
          <q-item clickable v-ripple @click="navigateTo('/analytics')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="analytics" />
            </q-item-section>
            <q-item-section>분석</q-item-section>
          </q-item>
          -->

          <q-item clickable v-ripple @click="navigateTo('/profile')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="person" />
            </q-item-section>
            <q-item-section>프로필</q-item-section>
          </q-item>

          <q-item clickable v-ripple @click="navigateTo('/notifications')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="notifications" />
            </q-item-section>
            <q-item-section>알림</q-item-section>
          </q-item>
        </template>

        <!-- 로그인하지 않은 사용자에게 표시되는 메뉴 -->
        <template v-else>
          <q-item clickable v-ripple @click="navigateTo('/signin')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="login" />
            </q-item-section>
            <q-item-section>로그인</q-item-section>
          </q-item>

          <q-item clickable v-ripple @click="navigateTo('/signup')" class="menu-item" active-class="menu-item-active">
            <q-item-section avatar>
              <q-icon name="person_add" />
            </q-item-section>
            <q-item-section>회원가입</q-item-section>
          </q-item>
        </template>
      </q-list>

      <div class="sidebar-footer">
        <q-btn flat class="help-btn" @click="showHelp = true">
          <q-icon name="help" />
          <span>도움말</span>
        </q-btn>
      </div>
    </q-drawer>

    <!-- 메인 컨텐츠 -->
    <q-page-container class="page-container">
      <router-view />
    </q-page-container>

    <!-- 도움말 다이얼로그 -->
    <q-dialog v-model="showHelp">
      <q-card class="help-dialog">
        <q-card-section class="help-header">
          <div class="text-h6">도움말</div>
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>
        <q-card-section class="help-content">
          <p>AI Site Builder를 사용하여 쉽고 빠르게 웹사이트를 만들어보세요!</p>
          <ul>
            <li>대시보드에서 프로젝트 현황을 확인하세요</li>
            <li>사이트 생성에서 AI의 도움을 받아 사이트를 만들어보세요</li>
            <li>템플릿을 활용하여 빠르게 시작하세요</li>
            <li>편집기에서 AI를 활용하여 사이트를 수정하세요</li>
          </ul>
        </q-card-section>
      </q-card>
    </q-dialog>
    <q-footer class="footer-gradient">
      <q-toolbar class="footer-toolbar">
        <!-- 가운데: 링크 + 간단 소개 -->
        <div class="footer-links">
          <span class="footer-intro">
            AI Site Builder
            <span>AI를 이용한 웹사이트 빌더</span>
          </span>
          <a href="mailto:contact@example.com" class="footer-link">
            <q-icon name="email" />
            <span>contact@example.com</span>
          </a>
          <a href="https://github.com/your-org/site-ai-client" target="_blank" class="footer-link git-link">
            <q-icon name="code" />
            <span>GitHub Repository</span>
          </a>
        </div>

        <!-- 오른쪽: 팀명 -->
        <div class="footer-team">
          <span>Team. 의지박약</span>
        </div>
      </q-toolbar>

      <!-- 하단 저작권 문구 -->
      <div class="footer-bottom">
        <span>© 2025 의지박약. All rights reserved.</span>
      </div>
    </q-footer>
  </q-layout>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'
import { useQuasar } from 'quasar'

export default defineComponent({
  name: 'MainLayout',

  setup() {
    const $q = useQuasar()
    const router = useRouter()
    const leftDrawerOpen = ref(false)
    const showUserMenu = ref(false)
    const showHelp = ref(false)
    const auth = useAuthStore()
    const notificationStore = useNotificationStore()
    const showNotifications = ref(false)

    // auth 객체가 초기화되지 않았을 때를 대비한 기본값 설정
    if (!auth) {
      console.warn('Auth store가 초기화되지 않았습니다.')
    }

    const toggleLeftDrawer = () => {
      leftDrawerOpen.value = !leftDrawerOpen.value
    }

    const navigateTo = (path) => {
      router.push(path)
      leftDrawerOpen.value = false
    }

    const handleLogout = () => {
      if (auth) {
        auth.logout()
        router.push('/signin')
      }
    }

    const markAsRead = (id) => {
      notificationStore.markAsRead(id)
    }

    const markAllAsRead = () => {
      notificationStore.markAllAsRead()
    }

    const removeNotification = (id) => {
      notificationStore.removeNotification(id)
    }

    const toggleNotifications = () => {
      showNotifications.value = !showNotifications.value
      
        $q.notify({
          type: 'warning',
          message: '아직 준비 중인 기능입니다.',
          icon: 'warning',
          position: 'top'
      })
    }

    // 프로필 아바타 URL 생성
    const getAvatarUrl = (avatarPath) => {
      if (!avatarPath) return ''
      
      // 외부 파일 서버 URL인 경우 그대로 반환
      if (avatarPath.startsWith('https://') || avatarPath.startsWith('http://')) {
        return avatarPath;
      }
      
      // 로컬 파일 경로인 경우
      if (avatarPath.startsWith('/uploads/')) {
        return `${process.env.VITE_SERVER_URL || 'http://localhost:6010'}/api${avatarPath}`;
      }
      
      // 파일명만 있는 경우
      if (avatarPath.includes('avatar-')) {
        return `${process.env.VITE_SERVER_URL || 'http://localhost:6010'}/api/uploads/${avatarPath}`;
      }
      
      return avatarPath;
    }

    // 아바타 이미지 로드 에러 처리
    const handleAvatarError = () => {
      // 이미지 로드 실패 시 기본 아이콘으로 표시
      console.warn('프로필 이미지 로드 실패')
    }

    // onMounted에서 auth.restore() 호출
    onMounted(async () => {
      console.log('MainLayout onMounted 시작')
      console.log('초기 auth 상태:', auth)
      
      try {
        if (auth && typeof auth.restore === 'function') {
          console.log('auth.restore() 호출 시작')
          await auth.restore()
          console.log('auth.restore() 완료, auth 상태:', auth)
          console.log('isAuthenticated:', auth?.isAuthenticated)
        } else {
          console.warn('auth 객체가 null이거나 restore 함수가 없습니다')
        }
      } catch (error) {
        console.error('auth.restore() 실행 중 오류:', error)
      }
    })

    return {
      leftDrawerOpen,
      showUserMenu,
      showHelp,
      showNotifications,
      notificationStore,
      toggleLeftDrawer,
      navigateTo,
      handleLogout,
      markAsRead,
      markAllAsRead,
      removeNotification,
      toggleNotifications,
      auth,
      getAvatarUrl,
      handleAvatarError
    }
  }
})
</script>

<style lang="scss" scoped>
.q-notify {
  z-index: 9999 !important;
}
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

// 알림 컨테이너 및 메뉴 스타일
.notification-container {
  position: relative;
  display: inline-block;
}

.notification-dialog {
  .q-dialog__inner--minimized > div {
    max-width: 400px;
    min-width: 350px;
  }
}

.notification-card {
  min-width: 350px;
  max-width: 400px;
  border-radius: 20px;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 16px 8px 16px;
}

.notification-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.mark-all-read-btn {
  color: #666;

  &:hover {
    color: #1976d2;
  }
}

.notification-list {
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f8f9fa;
  }

  &.unread {
    background-color: #e3f2fd;

    &:hover {
      background-color: #bbdefb;
    }
  }
}

.notification-title-text {
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.notification-message {
  color: #666;
  margin-bottom: 4px;
  line-height: 1.4;
}

.notification-time {
  color: #999;
  font-size: 12px;
}

.remove-notification-btn {
  color: #999;

  &:hover {
    color: #f44336;
  }
}

.no-notifications {
  text-align: center;
  padding: 40px 20px;
  color: #999;

  p {
    margin: 16px 0 0 0;
    font-size: 14px;
  }
}

.notification-footer {
  padding: 12px 16px;
  text-align: center;
}

.view-all-btn {
  color: #1976d2;
  font-weight: 500;

  &:hover {
    background-color: #e3f2fd;
  }
}

.main-layout {
  background: #fff;
  min-height: 100vh;
}

.header-gradient {
  //background: #77ACF1;
  background: #f9f9f9;
  backdrop-filter: blur(10px);
  color:black;
//  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.toolbar-modern {
  padding: 0 20px;
  height: 60px;
}

.menu-btn {
  color:black;
  font-size: 15px;
  margin-right: 15px;
}

.title-container {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}

.title-container:hover,
.title-container:focus,
.title-container:active {
  text-decoration: none;
  color: inherit;
}

.title-icon {
  font-size: 24px;
  color: #ffd700;
}

.title-text {
  font-family: NIKEA; //로고 폰트
  margin-top:7px;
  font-size: 22px;
  color:black;
  letter-spacing: 0.5px;
  position: absolute;
  left:80px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.action-btn {
  border-radius: 5px;
  padding: 0 10px ;
  color:black;
  font-size: 15px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
}

.signUp-btn{
  background: #77ACF1;
  color: white;
  font-weight: 600;

  &:hover {
    background: rgba(119, 172, 241, 0.9);
    color: white;
  }
}

.user-name{
  color:black;
  font-weight: 500;
}

.sidebar-modern {
  background-color: rgba(119, 172, 241, 0.9); // 투명도 줄이기
  backdrop-filter: blur(10px);                // 블러 강도 낮추기
  border-right: 2px solid #ffffff;
}

.sidebar-header {
  padding: 30px 20px;
  background: rgb(119, 172, 241, 0.5);
  text-align: center;
  color:black;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.logo-icon {
  font-size: 32px;
  color: #ffd700;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color:black;
}

.sidebar-menu {
  padding: 20px 0;
  background: transparent;
}

.menu-section-title {
  color: #667eea;
  font-weight: 600;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 20px 20px 10px 20px;
}

.menu-item {
  margin: 5px 15px;
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(102, 126, 234, 0.1);
    transform: translateX(5px);
  }
}

.menu-item-active {
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  color:black;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.menu-separator {
  margin: 20px 15px;
  background: rgba(102, 126, 234, 0.2);
}

.sidebar-footer {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 5px;
  border-top: 1px solid rgba(102, 126, 234, 0.1);
}

.help-btn {
  width: 100%;
  color: #667eea;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(102, 126, 234, 0.1);
  }
}

.page-container {
  background: transparent;
}

.help-dialog {
  min-width: 400px;
  border-radius: 16px;
  
  // 모바일에서 사이드바와 겹치지 않도록 z-index 조정
  @media (max-width: 768px) {
    z-index: 2000 !important; // 사이드바(z-index: 1000)보다 높게 설정
  }
}

.help-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(90deg, rgb(4, 0, 154, 0.6) 0%, rgb(4, 0, 154, 0.7) 20% , rgb(4, 0, 154, 0.6) 100%);
  color:  rgb(255, 255, 255);
  border-radius: 16px 16px 0 0;
}

.help-content {
  padding: 20px;

  ul {
    margin-top: 15px;
    padding-left: 20px;

    li {
      margin-bottom: 8px;
      color: #666;
    }
  }
}

.footer-gradient {
  background: transparent;
  color: #333;
  font-family: 'Noto Sans KR', sans-serif;
  display: block;
  width: 95%;
  margin:0 auto;
}

.footer-gradient::before {
  content: "";
  display: block;
  height: 1px;
  background-color: #ddd;
  margin: 0 auto 4px;
}

.footer-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 30px;
  flex-wrap: wrap;
}

/* 가운데 링크 + 소개 */
.footer-links {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
  //margin: 8px 0;
  align-items: center;
  gap:50px;
}

.footer-intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  font-size: 15px;
  color: #888;
}

/* 링크 */
.footer-link {
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: #888;
  text-decoration: none;
  font-size: 15px;
  transition: color 0.2s, text-decoration 0.2s;
}

.footer-link:hover {
  color: #cfcfcf;
}

.footer-intro span,
.footer-link span {
  display: block;
  font-size: 12px;
  color: #555;
  text-decoration: none;
}

/* 팀명 */
.footer-team {
  font-size: 14px;
  font-weight: 500;
  color: #888;
  text-align: right;
}

/* 저작권 */
.footer-bottom {
  text-align: center;
  padding: 20px 0;
  font-size: 12px;
  color: #777;
  background-color: rgba(255, 255, 255, 0.95);
  position:relative;
}

.footer-bottom::before {
  content: "";
  display: block;
  width: 300px;       /* 선 길이 */
  height: 1px;        /* 선 두께 */
  background-color: #ddd;
  margin: 0 auto 10px; /* 가운데 정렬 + 텍스트와 간격 */
}
// 반응형 디자인
@media (max-width: 768px) {
  .toolbar-modern {
    padding: 0 15px;
    height: 60px;
  }

  .title-text {
    font-size: 20px;
    position: absolute;
    left:70px;
  }

  .sidebar-modern {
    width: 280px;
    z-index: 1000; // 사이드바 z-index 명시적 설정
  }
  
  // 도움말 다이얼로그가 모바일에서 사이드바와 겹치지 않도록
  .help-dialog {
    z-index: 2000 !important;
    margin: 20px;
    max-width: calc(100vw - 40px);
    min-width: 280px;
  }
}

@media(max-width: 480px){
  .footer-links{
    gap:15px;
  }

  .footer-intro {
    font-size: 12px;
  }

  /* 링크 */
  .footer-link {
    font-size: 10px;
  }
  .footer-intro span,
  .footer-link span{
    font-size: 10px;
  }
  .footer-team{
    position: absolute;
    top:13px;
    right:25px;
    font-size: 10px;
  }

  .header-actions {
    flex-direction: row;
    align-items: flex-start;
  }

  .menu-btn {
    font-size: 0.8rem;
    margin-right: 5px;
  }
  .title-container{
    margin-left: -10px;
    flex-direction: row;
    gap: 5px;
  }

  .title-text {
    font-size: 15px;
    position: absolute;
    left:50px;
  }
  .action-btn {
    display: flex;
    white-space: nowrap;
    font-size: 0.8rem;
    padding: 0 8px;
    margin-top:5px;
  }

  .sidebar-modern {
    width: 100%;
    position: fixed;
    z-index: 1000;
    top: 0;
    left: 0;
    height: 100%;
    border-right: 2px solid #ff0000;
  }

  .sidebar-header {
    padding: 20px;
  }

  .sidebar-logo {
    flex-direction: column;
    align-items: center;
  }

  .logo-icon {
    font-size: 28px;
  }

  .user-name{
    margin-top:15px;
  }

  // 작은 화면에서 도움말 다이얼로그 최적화
  .help-dialog {
    z-index: 2000 !important;
    margin: 10px;
    max-width: calc(100vw - 20px);
    min-width: 260px;
  }
  .noti-btn{
    font-size: 13px;
  }
}

// 다크모드 스타일
.body--dark {
  .main-layout {
    background: rgba(30, 30, 30, 0.95);
  }

  .header-gradient {
    background: rgba(45, 45, 45, 0.95);
    color: #ecf0f1;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .signUp-btn{
    font-weight:500;
    color:#fff;

    &:hover{
      background: rgb(119, 172, 241,0.7) !important;
    }
  }

  .user-name{
    color: #fff;
  }

  .menu-btn,
  .action-btn {
    color: #ecf0f1;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }

  .title-text {
    color: #ecf0f1;
  }

  .sidebar-modern {
    background-color: rgba(45, 45, 45, 0.95);
    border-right: 2px solid rgba(255, 255, 255, 0.1);
  }

  .sidebar-header {
    background: rgba(60, 60, 60, 0.8);
    color: #ecf0f1;
  }

  .logo-text {
    color: #ecf0f1;
  }

  .menu-section-title {
    color: #77ACF1;
  }

  .menu-item {
    color: #ecf0f1;

    &:hover {
      background: rgba(119, 172, 241, 0.2);
    }
  }

  .menu-item-active {
    background: linear-gradient(90deg, #77ACF1 0%, #3EDBF0 100%);
    color: #2c3e50;
  }

  .menu-separator {
    background: rgba(255, 255, 255, 0.2);
  }

  .help-btn {
    color: #77ACF1;

    &:hover {
      background: rgba(119, 172, 241, 0.2);
    }
  }

  .sidebar-footer {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .help-dialog {
    background: rgba(45, 45, 45);
    color: #ecf0f1;
  }

  .help-header {
    background: linear-gradient(90deg, rgba(4, 0, 154, 0.4) 0%, rgba(4, 0, 154, 0.5) 20%, rgba(4, 0, 154, 0.4) 100%);
    color: #ecf0f1;
  }

  .help-content {
    ul li {
      color: rgba(236, 240, 241, 0.8);
    }
  }

  // 알림 다크모드 스타일
  .notification-card {
    background: rgba(45, 45, 45, 0.95);
    color: #ecf0f1;
  }

  .notification-title {
    color: #ecf0f1;
  }

  .notification-item {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    &.unread {
      background-color: rgba(119, 172, 241, 0.2);

      &:hover {
        background-color: rgba(119, 172, 241, 0.3);
      }
    }
  }

  .notification-title-text {
    color: #ecf0f1;
  }

  .notification-message {
    color: rgba(236, 240, 241, 0.8);
  }

  .notification-time {
    color: rgba(236, 240, 241, 0.6);
  }

  .no-notifications {
    color: rgba(236, 240, 241, 0.6);
  }

  .view-all-btn {
    color: #77ACF1;

    &:hover {
      background-color: rgba(119, 172, 241, 0.2);
    }
  }

  .mark-all-read-btn {
    color: rgba(236, 240, 241, 0.6);

    &:hover {
      color: #77ACF1;
    }
  }

  .remove-notification-btn {
    color: rgba(236, 240, 241, 0.6);

    &:hover {
      color: #f44336;
    }
  }

  .footer-gradient::before{
    background-color: #505050;
  }

  .footer-bottom{
    background: transparent;
  }

  .footer-bottom::before {
    background-color: #303030;
  }
}

.profile-btn {
  padding: 0;
  
  .q-avatar {
    cursor: pointer;
    transition: transform 0.2s ease;
    
    &:hover {
      transform: scale(1.1);
    }
  }
}
</style>
