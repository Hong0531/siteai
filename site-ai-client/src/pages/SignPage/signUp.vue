<template>
  <q-page class="signup-page">
    <div class="signup-container">
      <!-- 왼쪽 배경 섹션 -->
      <div class="background-section">
        <div class="background-content">
          <div class="logo-section">
            <h1>SITEAI</h1>
          </div>
          <div class="hero-text">
            <h2>바로 지금<br>AI와 함께 웹사이트를<br>만들어보세요</h2>
            <p>무료로 시작하고 언제든지 업그레이드할 수 있습니다</p>
          </div>
          <div class="benefits">
            <div class="benefit-item">
              <q-icon name="check_circle" color="white" />
              <span>무료 계정으로 시작</span>
            </div>
            <div class="benefit-item">
              <q-icon name="check_circle" color="white" />
              <span>AI 기반 사이트 생성</span>
            </div>
            <div class="benefit-item">
              <q-icon name="check_circle" color="white" />
              <span>24/7 고객 지원</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 오른쪽 회원가입 폼 -->
      <div class="form-section">
        <div class="form-container">
          <div class="form-header">
            <h2>회원가입</h2>
            <p>AI 사이트 빌더의 멤버가 되어보세요</p>
          </div>

          <form @submit.prevent="handleSignup" class="signup-form">
            <div class="form-group">
              <q-input
                v-model="name"
                label="이름"
                placeholder="홍길동"
                outlined
                class="form-input"
                :rules="[val => !!val || '이름을 입력해주세요']"
              >
                <template v-slot:prepend>
                  <q-icon name="person" />
                </template>
              </q-input>
            </div>

            <div class="form-group">
              <q-input
                v-model="email"
                type="email"
                label="이메일"
                placeholder="your@email.com"
                outlined
                class="form-input"
                :rules="[val => !!val || '이메일을 입력해주세요', val => validateEmail(val) || '올바른 이메일 형식을 입력해주세요']"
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
                placeholder="8자 이상 입력해주세요"
                outlined
                class="form-input"
                :rules="[val => !!val || '비밀번호를 입력해주세요', val => val.length >= 8 || '비밀번호는 8자 이상이어야 합니다']"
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

            <div class="form-group">
              <q-input
                v-model="passwordConfirm"
                :type="showPasswordConfirm ? 'text' : 'password'"
                label="비밀번호 확인"
                placeholder="비밀번호를 다시 입력해주세요"
                outlined
                class="form-input"
                :rules="[val => !!val || '비밀번호를 다시 입력해주세요', val => val === password || '비밀번호가 일치하지 않습니다']"
              >
                <template v-slot:prepend>
                  <q-icon name="lock" />
                </template>
                <template v-slot:append>
                  <q-icon
                    :name="showPasswordConfirm ? 'visibility' : 'visibility_off'"
                    class="cursor-pointer"
                    @click="showPasswordConfirm = !showPasswordConfirm"
                  />
                </template>
              </q-input>
            </div>

            <div class="form-options">
              <q-checkbox
                v-model="agreeTerms"
                label="이용약관 및 개인정보처리방침에 동의합니다"
                :rules="[val => val || '이용약관에 동의해주세요']"
              />
              <q-checkbox
                v-model="agreeMarketing"
                label="마케팅 정보 수신에 동의합니다 (선택사항)"
              />
            </div>

            <q-btn
              type="submit"
              color="primary"
              label="회원가입"
              class="signup-btn"
              :loading="loading"
              size="lg"
            />

          </form>

          <div class="signin-link">
            <p>이미 계정이 있으신가요?
              <q-btn flat color="primary" label="로그인" @click="goToSignin" no-caps />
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
  name: 'signUp',

  setup() {
    const router = useRouter()
    const auth = useAuthStore()
    const name = ref('')
    const email = ref('')
    const password = ref('')
    const passwordConfirm = ref('')
    const showPassword = ref(false)
    const showPasswordConfirm = ref(false)
    const agreeTerms = ref(false)
    const agreeMarketing = ref(false)
    const loading = ref(false)
    const errorMsg = ref('')

    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    }

    const handleSignup = async () => {
      errorMsg.value = ''
      if (!name.value || !email.value || !password.value || !passwordConfirm.value || !agreeTerms.value) {
        errorMsg.value = '모든 필수 항목을 입력하고 약관에 동의해야 합니다.'
        return
      }
      if (!validateEmail(email.value)) {
        errorMsg.value = '올바른 이메일 형식을 입력하세요.'
        return
      }
      if (password.value.length < 8) {
        errorMsg.value = '비밀번호는 8자 이상이어야 합니다.'
        return
      }
      if (password.value !== passwordConfirm.value) {
        errorMsg.value = '비밀번호가 일치하지 않습니다.'
        return
      }
      loading.value = true
      const ok = await auth.signup(email.value, password.value, name.value)
      loading.value = false
      if (ok) {
        router.push('/signin')
      } else {
        errorMsg.value = auth.error || '회원가입에 실패했습니다.'
      }
    }

    const goToSignin = () => {
      router.push('/signin')
    }

    return {
      name,
      email,
      password,
      passwordConfirm,
      showPassword,
      showPasswordConfirm,
      agreeTerms,
      agreeMarketing,
      loading,
      validateEmail,
      handleSignup,
      goToSignin,
      errorMsg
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

.signup-page {
  min-height: 100vh;
  background: linear-gradient(135deg, rgb(119, 172, 241) 30%, rgb(192, 254, 252) 100%);
}

.signup-container {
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
  margin-bottom: 15px;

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

.benefits {
  margin-left:60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.benefit-item {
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

.signup-form {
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
  flex-direction: column;
  gap: 12px;
  margin-bottom: 30px;
}

.signup-btn {
  width: 100%;
  border-radius: 12px;
  font-weight: 600;
  margin-bottom: 30px;
}

.signin-link {
  text-align: center;

  p {
    margin: 0;
    color: #7f8c8d;
  }
}

// 반응형 디자인
@media (max-width: 768px) {
  .signup-container {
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
  .benefits{
    margin-left: 0px;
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
    margin-bottom:-5px;
  }
  .benefits{
    margin-left: 0px;
    display: flex;
    gap:5px;
  }
  .benefit-item{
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
}
</style>
