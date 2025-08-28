<template>
  <div v-if="isReady">
    <router-view />
  </div>
  <div v-else class="loading-container">
    <div class="loading-spinner">로딩 중...</div>
  </div>
</template>

<script>
import { defineComponent, onMounted, ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

export default defineComponent({
  name: 'App',
  setup() {
    const authStore = useAuthStore();
    const isReady = ref(false);

    onMounted(async () => {
      console.log('App.vue onMounted 시작')
      console.log('authStore 상태:', authStore)
      
      try {
        // 인증 상태 복원 시도
        if (authStore && typeof authStore.restore === 'function') {
          console.log('authStore.restore() 호출 시작')
          await authStore.restore();
          console.log('authStore.restore() 완료')
        } else {
          console.warn('authStore가 null이거나 restore 함수가 없습니다')
        }
      } catch (error) {
        console.error('Auth restoration failed on app start:', error);
        try {
          if (authStore && typeof authStore.clearAuthState === 'function') {
            await authStore.clearAuthState();
          }
        } catch (clearError) {
          console.error('Failed to clear auth state:', clearError);
        }
      } finally {
        // 인증 초기화 완료 후 라우터 활성화
        console.log('App 초기화 완료, 라우터 활성화')
        isReady.value = true;
      }
    });

    return {
      isReady
    };
  }
});
</script>

<style>
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 18px;
  color: #666;
}

.loading-spinner {
  text-align: center;
}
</style>
