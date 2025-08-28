<template>
  <q-page class="forgot-password-page">
    <div class="forgot-password-container">
      <!-- 왼쪽 배경 섹션 -->
      <div class="background-section">
        <div class="background-content">
          <div class="logo-section">
            <q-icon name="auto_awesome" size="48px" color="white" />
            <h1>AI Site Builder</h1>
          </div>
          <div class="hero-text">
            <h2>비밀번호를<br>잊으셨나요?</h2>
            <p>이메일 주소를 입력하시면<br>비밀번호 재설정 링크를 보내드립니다</p>
          </div>
          <div class="benefits">
            <div class="benefit-item">
              <q-icon name="security" color="white" />
              <span>안전한 비밀번호 재설정</span>
            </div>
            <div class="benefit-item">
              <q-icon name="email" color="white" />
              <span>이메일로 즉시 전송</span>
            </div>
            <div class="benefit-item">
              <q-icon name="support_agent" color="white" />
              <span>24/7 고객 지원</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 오른쪽 비밀번호 찾기 폼 -->
      <div class="form-section">
        <div class="form-container">
          <div class="form-header">
            <h2>비밀번호 찾기</h2>
            <p>가입하신 이메일 주소를 입력해주세요</p>
          </div>

          <form @submit.prevent="handleForgotPassword" class="forgot-password-form">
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

            <q-btn
              type="submit"
              color="primary"
              label="비밀번호 재설정 이메일 보내기"
              class="submit-btn"
              :loading="loading"
              size="lg"
            />

            <div v-if="errorMsg" class="error-message">
              {{ errorMsg }}
            </div>

            <div v-if="successMsg" class="success-message">
              {{ successMsg }}
            </div>
          </form>

          <div class="links">
            <p>
              <q-btn flat color="primary" label="로그인으로 돌아가기" @click="goToSignin" no-caps />
            </p>
            <p>
              계정이 없으신가요?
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
  name: 'forgotPassword',

  setup() {
    const router = useRouter()
    const auth = useAuthStore()
    const email = ref('')
    const loading = ref(false)
    const errorMsg = ref('')
    const successMsg = ref('')

    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    }

    const handleForgotPassword = async () => {
      errorMsg.value = ''
      successMsg.value = ''
      
      if (!email.value) {
        errorMsg.value = '이메일을 입력해주세요.'
        return
      }
      if (!validateEmail(email.value)) {
        errorMsg.value = '올바른 이메일 형식을 입력하세요.'
        return
      }
      
      loading.value = true
      const ok = await auth.forgotPassword(email.value)
      loading.value = false
      
      if (ok) {
        successMsg.value = '비밀번호 재설정 이메일이 발송되었습니다. 이메일을 확인해주세요.'
        email.value = ''
      } else {
        errorMsg.value = auth.error || '비밀번호 찾기 처리 중 오류가 발생했습니다.'
      }
    }

    const goToSignin = () => {
      router.push('/signin')
    }

    const goToSignup = () => {
      router.push('/signup')
    }

    return {
      email,
      loading,
      errorMsg,
      successMsg,
      validateEmail,
      handleForgotPassword,
      goToSignin,
      goToSignup
    }
  }
})
</script>

<style lang="scss" scoped>
.forgot-password-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.forgot-password-container {
  display: flex;
  min-height: 100vh;
}

.background-section {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  margin-bottom: 40px;

  h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 16px 0 0 0;
  }
}

.hero-text {
  margin-bottom: 40px;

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

.forgot-password-form {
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

.submit-btn {
  width: 100%;
  border-radius: 12px;
  font-weight: 600;
  margin-bottom: 20px;
}

.error-message {
  color: #e74c3c;
  text-align: center;
  margin-bottom: 20px;
  padding: 12px;
  background: #fdf2f2;
  border-radius: 8px;
  border: 1px solid #fecaca;
}

.success-message {
  color: #27ae60;
  text-align: center;
  margin-bottom: 20px;
  padding: 12px;
  background: #f0fdf4;
  border-radius: 8px;
  border: 1px solid #bbf7d0;
}

.links {
  text-align: center;

  p {
    margin: 12px 0;
    color: #7f8c8d;
  }
}

// 반응형 디자인
@media (max-width: 768px) {
  .forgot-password-container {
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
    font-size: 24px;
  }
}
</style>
