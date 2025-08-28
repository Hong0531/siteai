<template>
  <q-page class="signin-page">
    <div class="signin-container">
      <!-- 왼쪽 배경 섹션 -->
      <div class="background-section">
        <div class="background-content">
          <div class="logo-section">
            <h1>SITEAI</h1>
          </div>
          <div class="hero-text">
            <h2>AI의 도움으로<br>멋진 웹사이트를<br>만들어보세요</h2>
            <p>인공지능이 당신의 아이디어를 현실로 만들어드립니다</p>
          </div>
          <div class="features">
            <div class="feature-item">
              <q-icon name="auto_awesome" color="white" />
              <span>AI 기반 사이트 생성</span>
            </div>
            <div class="feature-item">
              <q-icon name="speed" color="white" />
              <span>빠른 개발 속도</span>
            </div>
            <div class="feature-item">
              <q-icon name="devices" color="white" />
              <span>반응형 디자인</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 오른쪽 로그인 폼 -->
      <div class="form-section">
        <div class="form-container">
          <div class="form-header">
            <h2>로그인</h2>
            <p>계정에 로그인하여 AI 사이트 빌더를 시작하세요</p>
          </div>

          <form @submit.prevent="handleLogin" class="login-form">
            <div class="form-group">
              <q-input
                v-model="email"
                type="email"
                label="이메일"
                placeholder="your@email.com"
                outlined
                class="form-input"
                :rules="[val => !!val || '이메일을 입력해주세요']"
              >
                <template v-slot:prepend>
                  <q-icon name="email" />
                </template>
              </q-input>
            </div>

            <div class="form-group">
              <q-input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                label="비밀번호"
                placeholder="비밀번호를 입력하세요"
                outlined
                class="form-input"
                :rules="[val => !!val || '비밀번호를 입력해주세요']"
              >
                <template v-slot:prepend>
                  <q-icon name="lock" />
                </template>
                <template v-slot:append>
                  <q-icon
                    :name="showPassword ? 'visibility' : 'visibility_off'"
                    class="cursor-pointer"
                    @click="showPassword = !showPassword"
                  />
                </template>
              </q-input>
            </div>

            <div class="form-options">
              <q-checkbox v-model="rememberMe" label="로그인 상태 유지" />
              <q-btn flat color="primary" label="비밀번호 찾기" @click="goToForgotPassword" no-caps />
            </div>

            <q-btn
              type="submit"
              color="primary"
              label="로그인"
              class="login-btn"
              :loading="loading"
              size="lg"
            />
            <div v-if="errorMsg" style="color:red; margin-bottom:12px;">{{ errorMsg }}</div>
          </form>

          <div class="signup-link">
            <p>계정이 없으신가요?
              <q-btn flat color="primary" label="회원가입" @click="goToSignup" no-caps />
            </p>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default defineComponent({
  name: 'signin',

  setup() {
    const router = useRouter()
    const auth = useAuthStore()
    const email = ref('')
    const password = ref('')
    const showPassword = ref(false)
    const rememberMe = ref(false)
    const loading = ref(false)
    const errorMsg = ref('')

    const handleLogin = async () => {
      errorMsg.value = ''
      if (!email.value || !password.value) {
        errorMsg.value = '이메일과 비밀번호를 입력하세요.'
        return
      }
      loading.value = true
      const ok = await auth.login(email.value, password.value, rememberMe.value)
      loading.value = false
      if (ok) {
        const redirect = router.currentRoute.value.query.redirect || '/'
        router.push(redirect)
      } else {
        errorMsg.value = auth.error || '로그인에 실패했습니다.'
      }
    }



    const goToSignup = () => {
      router.push('/signup')
    }

    const goToForgotPassword = () => {
      router.push('/forgot-password')
    }

    return {
      email,
      password,
      showPassword,
      rememberMe,
      loading,
      handleLogin,
      goToSignup,
      errorMsg,
      goToForgotPassword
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
    border-color: #c8e0ff;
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

.signin-page {
  min-height: 100vh;
  background: linear-gradient(135deg, rgb(119, 172, 241) 30%, rgb(192, 254, 252) 100%);
}

.signin-container {
  display: flex;
  min-height: 100vh;
}

.background-section {
  flex: 1;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/><circle cx="10" cy="60" r="0.5" fill="white" opacity="0.1"/><circle cx="90" cy="40" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  }
}

.background-content {
  position: relative;
  z-index: 1;
  color: white;
  text-align: center;
  max-width: 500px;
}

.logo-section {
  font-family: NIKEA;
  margin-bottom: 0;

  h1 {
    font-size: 32px;
    margin: 0;
  }
}

.hero-text {
  margin-bottom: 20px;

  h2 {
    font-size: 48px;
    font-weight: 700;
    line-height: 1.2;
    margin: 0 0 20px 0;
  }

  p {
    font-size: 18px;
    opacity: 0.9;
    margin: 0;
    line-height: 1.6;
  }
}

.features {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 16px;
  opacity: 0.9;

  .q-icon {
    font-size: 20px;
  }
}

.form-section {
  flex: 1;
  margin-top:20px;
  border-radius: 20px 0 0 0;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.form-container {
  width: 100%;
  max-width: 400px;
}

.form-header {
  text-align: center;
  margin-bottom: 40px;

  h2 {
    font-size: 32px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 12px 0;
  }

  p {
    font-size: 16px;
    color: #7f8c8d;
    margin: 0;
  }
}

.login-form {
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

.form-input {
  .q-field__control {
    border-radius: 12px;
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.login-btn {
  width: 100%;
  border-radius: 12px;
  font-weight: 600;
  margin-bottom: 30px;
}

.divider {
  position: relative;
  text-align: center;
  margin: 30px 0;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e1e8ed;
  }

  span {
    background: white;
    padding: 0 20px;
    color: #7f8c8d;
    font-size: 14px;
  }
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 30px;
}

.social-btn {
  border-radius: 12px;
  font-weight: 500;
}

.signup-link {
  text-align: center;

  p {
    margin: 0;
    color: #7f8c8d;
  }
}

// 반응형 디자인
@media (max-width: 768px) {
  .signin-container {
    flex-direction: column;
  }

  .background-section {
    padding: 20px;
    min-height: 300px;
  }

  .hero-text h2 {
    font-size: 32px;
  }

  .form-section {
    padding: 20px;
  }

  .form-container {
    max-width: 100%;
  }
}

@media (max-width: 480px) {
  .background-section {
    min-height: 200px;
  }

  .hero-text h2 {
    font-size: 24px;
  }

  .logo-section h1 {
    font-size: 20px;
    margin-bottom:-30px;
  }
  .hero-text h2{
    font-size: 20px;
  }
  .hero-text p{
    font-size: 13px;
    font-weight: 700;
    margin-bottom:-10px;
  }
  .features{
    display: flex;
    gap:5px;
  }
  .feature-item{
    font-size: 13px;
  }
}

.body--dark{
  .form-section{
    background: rgba(30, 30, 30,0.95);
  }

  .form-header{
    h2{
      color:white;
    }
    p{
      color:#cfcfcf;
    }
  }
  .divider{
    span{
    background: rgba(30, 30, 30,0.1);
    color:#cfcfcf;
    }
      
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #2d2d2d;
    }
  }
  
  .form-input{
      &.has-value .q-field__control {
      background-color: #207ed1 !important;
      color: #007bff;
    }
  }
}
</style>
