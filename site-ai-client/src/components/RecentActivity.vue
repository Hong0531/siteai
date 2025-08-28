<template>
  <q-card class="content-card">
    <q-card-section class="card-header">
      <div class="card-title">
        <q-icon name="history" class="title-icon" />
        <span>최근 활동</span>
      </div>
    </q-card-section>

    <q-card-section>
      <template v-if="loading">
        <q-skeleton type="QItem" v-for="n in 4" :key="n" class="q-mb-sm" />
      </template>

      <template v-else-if="activities.length === 0">
        <div class="empty">
          <q-icon name="history" size="48px" color="grey-5" />
          <p>최근 활동이 없습니다</p>
          <div class="sub-text">새로운 프로젝트를 만들거나 기존 프로젝트를 편집해보세요</div>
        </div>
      </template>

      <div v-else class="activity-list">
        <div v-for="activity in activities" :key="activity.id" class="activity-item">
          <div class="activity-icon">
            <q-avatar :color="activity.color" size="32px">
              <q-icon :name="activity.icon" size="16px" />
            </q-avatar>
          </div>
          <div class="activity-content">
            <div class="activity-text">{{ activity.text }}</div>
            <div class="activity-time">{{ activity.time }}</div>
          </div>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue'
import api from '@/services/api'

export default defineComponent({
  name: 'RecentActivity',
  setup() {
    const activities = ref([])
    const loading = ref(true)

    const load = async () => {
      loading.value = true
      try {
        const res = await api.get('/activities')
        activities.value = res.data?.activities || []
      } catch (e) {
        console.error('활동 내역 로딩 실패:', e)
        activities.value = []
      } finally {
        loading.value = false
      }
    }

    onMounted(load)

    return { activities, loading }
  }
})
</script>

<style scoped>
.content-card { 
  box-shadow: 0 8px 32px rgba(0,0,0,0.1); 
  border-radius: 16px;
  border: none;
  backdrop-filter: blur(20px);
  background: transparent;
  margin-bottom: 20px;
}

.card-header { 
  display: flex; 
  align-items: center; 
  justify-content: space-between; 
  padding: 20px 20px 16px;
}

.card-title { 
  display: flex; 
  align-items: center; 
  gap: 12px; 
  font-weight: 600; 
  font-size: 18px;
  color: #2c3e50;
}

.title-icon { 
  color: #667eea; 
}

.activity-list { 
  padding: 0; 
}

.activity-item { 
  display: flex; 
  align-items: center; 
  gap: 16px; 
  padding: 16px 0; 
  border-bottom: 1px solid rgba(0,0,0,0.05);
  transition: background-color 0.2s ease;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-item:hover {
  background-color: rgba(0,0,0,0.02);
  border-radius: 8px;
  padding: 16px;
  margin: 0 -16px;
}

.activity-content { 
  flex: 1; 
}

.activity-text { 
  font-size: 14px; 
  color: #2c3e50;
  margin-bottom: 4px;
  font-weight: 500;
}

.activity-time { 
  font-size: 12px; 
  color: #7f8c8d; 
}

.empty { 
  text-align: center; 
  color: #7f8c8d; 
  padding: 40px 20px;
}

.empty .q-icon {
  margin-bottom: 16px;
  opacity: 0.6;
}

.empty p {
  font-size: 18px;
  margin-bottom: 8px;
  color: #6c757d;
  font-weight: 600;
}

.empty .sub-text {
  font-size: 14px;
  color: #adb5bd;
  line-height: 1.5;
}

/* 다크모드 지원 */
.body--dark {
  .card-title {
    color: #ecf0f1;
  }
  
  .activity-text {
    color: #ecf0f1;
  }
  
  .activity-item:hover {
    background-color: rgba(255, 255, 255, 0.05);
  }
  
  .empty p {
    color: #bdc3c7;
  }
  
  .empty .sub-text {
    color: #95a5a6;
  }
}
</style>


