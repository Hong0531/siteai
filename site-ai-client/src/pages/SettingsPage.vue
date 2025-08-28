<template>
  <q-page class="settings-page">
    <div class="page-header">
      <div class="header-content">
        <div class="header-info">
          <h1 class="page-title">설정</h1>
          <p class="page-subtitle">계정 및 앱 설정을 관리하세요</p>
        </div>
      </div>
    </div>

    <div class="settings-content">
      <q-card class="settings-card">
        <q-card-section class="card-header">
          <h3>설정 관리</h3>
        </q-card-section>
        <q-card-section class="settings-info">
          <div class="info-icon">
            <q-icon name="settings" size="80px" color="primary" />
          </div>
          <h4>마이페이지에서 설정을 관리하세요</h4>
          <p>계정 정보, 비밀번호 변경, 앱 설정 등 모든 설정을 마이페이지에서 한 번에 관리할 수 있습니다.</p>
          
          <div class="action-buttons">
            <q-btn
              color="primary"
              icon="person"
              label="마이페이지로 이동"
              size="lg"
              @click="goToProfile"
            />
          </div>
        </q-card-section>
      </q-card>

      <q-card class="quick-settings-card">
        <q-card-section class="card-header">
          <h3>빠른 설정</h3>
        </q-card-section>
        <q-card-section class="quick-settings">
          <div class="setting-item">
            <div class="setting-info">
              <h4>테마 설정</h4>
              <p>라이트/다크 모드 전환</p>
            </div>
            <q-toggle
              v-model="darkMode"
              color="primary"
              @update:model-value="toggleTheme"
            />
          </div>
          
          <q-separator class="setting-separator" />
          
          <div class="setting-item">
            <div class="setting-info">
              <h4>알림 설정</h4>
              <p>앱 내 알림 활성화/비활성화</p>
            </div>
            <q-toggle
              v-model="notifications"
              color="primary"
            />
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue'
import { useRouter } from 'vue-router'

export default defineComponent({
  name: 'SettingsPage',

  setup() {
    const router = useRouter()
    const darkMode = ref(false)
    const notifications = ref(true)

    const goToProfile = () => {
      router.push('/profile')
    }

    const toggleTheme = (value) => {
      // 테마 변경 로직 (추후 구현)
      console.log('테마 변경:', value ? '다크' : '라이트')
    }

    return {
      darkMode,
      notifications,
      goToProfile,
      toggleTheme
    }
  }
})
</script>

<style lang="scss" scoped>
.settings-page {
  background: #fff;
  min-height: 100vh;
  padding: 20px;
}

.page-header {
  margin-bottom: 30px;
}

.header-content {
  background: rgba(62, 219, 240, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid rgba(62, 219, 240, 0.2);
  text-align: center;
}

.page-title {
  color: rgb(0, 0, 0);
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 8px 0;
}

.page-subtitle {
  color: rgba(0, 0, 0, 0.8);
  font-size: 16px;
  margin: 0;
}

.settings-content {
  margin-bottom: 30px;
}

.settings-card,
.quick-settings-card {
  border-radius: 16px;
  border: none;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95);
  margin-bottom: 20px;
}

.card-header {
  background: rgb(119, 172, 241, 0.8);
  color: white;
  border-radius: 16px 16px 0 0;

  h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }
}

.settings-info {
  text-align: center;
  padding: 40px 20px;
}

.info-icon {
  margin-bottom: 20px;
}

.settings-info h4 {
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 16px 0;
}

.settings-info p {
  font-size: 16px;
  color: #7f8c8d;
  margin: 0 0 30px 0;
  line-height: 1.6;
}

.action-buttons {
  margin-top: 30px;
}

.quick-settings {
  padding: 30px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
}

.setting-info {
  flex: 1;
}

.setting-info h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 4px 0;
}

.setting-info p {
  font-size: 14px;
  color: #7f8c8d;
  margin: 0;
}

.setting-separator {
  margin: 0;
  background: rgba(102, 126, 234, 0.2);
}

// 반응형 디자인
@media (max-width: 768px) {
  .settings-page {
    padding: 15px;
  }

  .page-title {
    font-size: 24px;
  }

  .settings-info {
    padding: 30px 15px;
  }

  .quick-settings {
    padding: 20px;
  }
}
</style>
