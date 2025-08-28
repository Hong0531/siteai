<template>
  <q-page class="profile-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-info">
          <h1 class="page-title">마이페이지</h1>
          <p class="page-subtitle">계정 정보와 설정을 관리하세요</p>
        </div>
      </div>
    </div>

    <div class="profile-content">
      <div class="row q-col-gutter-lg">
        <!-- 왼쪽 컬럼: 프로필 정보 -->
        <div class="col-12 col-lg-4">
          <!-- 프로필 카드 -->
      <q-card class="profile-card">
            <q-card-section class="profile-header">
              <div class="profile-avatar">
                  <q-avatar size="120px" color="gray">
                  <img
                    v-if="user?.avatar && !imageLoadError"
                    :src="getAvatarUrl(user.avatar)"
                    alt="프로필 사진"
                    @error="handleImageError"
                    @load="handleImageLoad"
                  />
                  <q-icon v-else name="person" size="80px" />
                </q-avatar>
                                <!-- 디버깅 정보 (개발용) -->
                <!-- <div v-if="user?.avatar" class="debug-info" style="font-size: 10px; color: #666; margin-top: 5px;">
                  Avatar: {{ user.avatar }}<br>
                  Full URL: {{ getAvatarUrl(user.avatar) }}<br>
                  <button @click="testImageUrl" style="font-size: 8px; padding: 2px 4px;">테스트</button>
                </div> -->
                <q-btn
                  flat
                  round
                  icon="edit"
                  color="primary"
                  class="edit-avatar-btn"
                  @click="editAvatar = true"
                />
              </div>
              <div class="profile-info">
                <h2 class="profile-name">{{ user?.name || '사용자' }}</h2>
                <p class="profile-email">{{ user?.email || 'email@example.com' }}</p>
                <div class="profile-stats">
                  <div class="stat-item">
                    <span class="stat-number">{{ projectCount }}</span>
                    <span class="stat-label">프로젝트</span>
                  </div>
                </div>
              </div>
            </q-card-section>

            <q-card-section class="profile-details">
              <div class="detail-item">
                <q-icon name="calendar_today" color="primary" />
                <span>가입일: {{ formatDate(user?.createdAt) || '정보 없음' }}</span>
              </div>
              <div class="detail-item">
                <q-icon name="access_time" color="primary" />
                <span>마지막 로그인: {{ formatLastLogin(user?.lastLoginAt) || '정보 없음' }}</span>
              </div>
            </q-card-section>
          </q-card>

          <!-- 빠른 액션 -->
          <q-card class="quick-actions-card">
            <q-card-section class="card-header">
              <h3>빠른 액션</h3>
            </q-card-section>
            <q-card-section class="quick-actions">
              <q-btn
                class="qick-action-btns new-project-btn"
                icon="add_circle"
                label="새 프로젝트"
                @click="createNewProject"
              />
              <q-btn
                class="qick-action-btns temp-select-btn"
                icon="content_copy"
                label="템플릿 선택"
                @click="goToTemplates"
              />

            </q-card-section>
          </q-card>
                    <!-- 앱 설정 -->
          <q-card class="app-settings-card">
            <q-card-section class="card-header">
              <h3>앱 설정</h3>
            </q-card-section>
            <q-card-section class="app-settings-content">
              <div class="setting-group">
                <div class="group-header">
                  <h4>테마 설정</h4>
                </div>
                <div class="theme-setting">
                  <div class="theme-option">
                    <q-icon name="light_mode" size="24px" />
                    <span>라이트 모드</span>
                  </div>
                  <q-toggle
                    v-model="isDarkMode"
                    @update:model-value="(value) => toggleDarkMode(value)"
                    color="primary"
                    size="lg"
                    :true-value="true"
                    :false-value="false"
                  />
                  <div class="theme-option">
                    <q-icon name="dark_mode" size="24px" />
                    <span>다크 모드</span>
                  </div>
                </div>
              </div>

              <q-separator class="setting-separator" />

              <div class="setting-group">
                <div class="group-header">
                  <h4>알림 설정</h4>
                  <q-btn
                    class="btns-color"
                    label="설정 저장"
                    @click="saveAppSettings"
                    :loading="settingsLoading"
                  />
                </div>
                <q-toggle
                  v-model="appSettings.emailNotifications"
                  label="이메일 알림"
                  @click.prevent="onToggle('emailNotifications', appSettings.emailNotifications)"
                />
                <q-toggle
                  v-model="appSettings.pushNotifications"
                  label="푸시 알림"
                  @click.prevent="onToggle('pushNotifications', appSettings.pushNotifications)"
                />
                <q-toggle
                  v-model="appSettings.marketingEmails"
                  label="마케팅 이메일"
                  @click.prevent="onToggle('marketingEmails', appSettings.marketingEmails)"
                />
              </div>
            </q-card-section>
          </q-card>
        </div>

        <!-- 오른쪽 컬럼: 설정 및 활동 -->
        <div class="col-12 col-lg-8">
          <!-- 계정 설정 -->
          <q-card class="settings-card">
            <q-card-section class="card-header">
              <h3>계정 설정</h3>
            </q-card-section>
            <q-card-section class="settings-content">
              <div class="setting-group">
                <div class="group-header">
                  <h4>개인정보</h4>
                  <q-btn
                    class="btns-color"
                    label="개인정보 수정"
                    @click="updateProfile"
                    :loading="profileLoading"
                  />
                </div>
                <q-input
                  v-model="profileForm.name"
                  label="이름"
                  outlined
                  class="setting-input"
                />
                <q-input
                  v-model="profileForm.email"
                  label="이메일"
                  type="email"
                  outlined
                  class="setting-input"
                />
              </div>

              <q-separator class="setting-separator" />

              <div class="setting-group">
                <div class="group-header">
                  <h4>비밀번호 변경</h4>
                  <q-btn
                    class="btns-color"
                    label="비밀번호 변경"
                    @click="changePassword"
                    :loading="passwordLoading"
                  />
                </div>
                <q-input
                  v-model="passwordForm.currentPassword"
                  label="현재 비밀번호"
                  type="password"
                  outlined
                  class="setting-input"
                />
                <q-input
                  v-model="passwordForm.newPassword"
                  label="새 비밀번호"
                  type="password"
                  outlined
                  class="setting-input"
                />
                <q-input
                  v-model="passwordForm.confirmPassword"
                  label="새 비밀번호 확인"
                  type="password"
                  outlined
                  class="setting-input"
                />
              </div>

              <q-separator class="setting-separator" />

              <div class="setting-group">
                <q-btn
                  class="delete-btn"
                  label="계정 삭제"
                  @click="showDeleteConfirm = true"
                />
              </div>
            </q-card-section>
          </q-card>



          <!-- 활동 내역 -->
          <q-card class="activity-card">
            <q-card-section class="card-header">
              <h3>활동 내역</h3>
              <q-btn 
                flat 
                round 
                icon="refresh" 
                @click="fetchRecentActivities"
                :loading="activitiesLoading"
                title="활동 내역 새로고침"
              />
            </q-card-section>
            <q-card-section class="activity-content">
              <div v-if="recentActivities.length === 0" class="no-activities">
                <q-icon name="info" size="48px" color="grey-5" />
                <p>아직 활동 내역이 없습니다.</p>
                <p>새로운 프로젝트를 만들어보세요!</p>
              </div>
              <div v-else class="activity-item" v-for="activity in recentActivities" :key="activity.id">
                <div class="activity-icon">
                  <q-avatar :color="getActivityColor(activity.type)" size="32px">
                    <q-icon :name="getActivityIcon(activity.type)" size="16px" />
                  </q-avatar>
                </div>
                <div class="activity-info">
                  <div class="activity-text">
                    {{ activity.description }}
                  </div>
                  <div class="activity-time">{{ formatActivityTime(activity.createdAt) }}</div>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>

    <!-- 프로필 사진 편집 다이얼로그 -->
    <q-dialog v-model="editAvatar">
      <q-card class="avatar-dialog">
        <q-card-section class="dialog-header">
          <h3>프로필 사진 변경</h3>
        </q-card-section>
        <q-card-section class="avatar-upload">
          <q-file
            v-model="avatarFile"
            label="이미지 선택"
            accept="image/*"
            outlined
            class="avatar-input"
            @update:model-value="handleAvatarChange"
          />
          <div class="avatar-preview" v-if="avatarFile">
            <img :src="avatarPreview" alt="프로필 미리보기" />
          </div>
        </q-card-section>
        <q-card-section class="dialog-actions">
          <q-btn
            color="primary"
            label="변경"
            @click="updateAvatar"
            :loading="avatarLoading"
          />
          <q-btn
            outline
            color="primary"
            label="취소"
            @click="editAvatar = false"
          />
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- 계정 삭제 확인 다이얼로그 -->
    <q-dialog v-model="showDeleteConfirm">
      <q-card class="delete-dialog">
        <q-card-section class="dialog-header">
          <h3>계정 삭제 확인</h3>
        </q-card-section>
        <q-card-section class="delete-warning">
          <q-icon name="warning" color="negative" size="48px" />
          <p>정말로 계정을 삭제하시겠습니까?</p>
          <p>이 작업은 되돌릴 수 없습니다.</p>
        </q-card-section>
        <q-card-section class="dialog-actions">
          <q-btn
            color="negative"
            label="계정 삭제"
            @click="deleteAccount"
            :loading="deleteLoading"
          />
          <q-btn
            outline
            color="primary"
            label="취소"
            @click="showDeleteConfirm = false"
          />
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script>
import { defineComponent, ref, reactive, onMounted, onUnmounted, getCurrentInstance, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useProjectStore } from '@/stores/project'
import { useQuasar } from 'quasar'
import { useNotificationStore } from '@/stores/notification'
import { authApi } from '@/services/authApi'
import api from '@/services/api'

export default defineComponent({
  name: 'ProfilePage',

  setup() {
    const router = useRouter()
    const auth = useAuthStore()
    const projectStore = useProjectStore()
    const $q = useQuasar()
    const notificationStore = useNotificationStore()
    const { proxy } = getCurrentInstance() // setup 함수 최상단에서 호출

    // 상태 관리
    const profileLoading = ref(false)
    const passwordLoading = ref(false)
    const settingsLoading = ref(false)
    const avatarLoading = ref(false)
    const deleteLoading = ref(false)
    const editAvatar = ref(false)
    const showDeleteConfirm = ref(false)
    const avatarFile = ref(null)
    const avatarPreview = ref('')
    const isDarkMode = ref(false)
    const imageLoadError = ref(false)
    const activitiesLoading = ref(false)

    // 폼 데이터
    const profileForm = reactive({
      name: '',
      email: ''
    })

    const passwordForm = reactive({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })

    const appSettings = reactive({
      emailNotifications: false,
      pushNotifications: false,
      marketingEmails: false
    })

    //알람 설정 미지원
    const onToggle = (key, val) => {
      // 알림 표시
      $q.notify({
        type: 'warning',
        message: '아직 준비 중인 기능입니다.',
        icon: 'warning',
        position: 'top'
      });
      // 토글을 false로 변경
      appSettings[key] = !val;
    };
    
    // 활동 내역 (프로젝트 기반)
    const recentActivities = ref([])

    // 프로젝트 개수 계산
    const projectCount = computed(() => {
      return projectStore.projects.length
    })

    // 날짜 포맷팅 함수
    const formatDate = (dateString) => {
      if (!dateString) return null
      
      try {
        const date = new Date(dateString)
        if (isNaN(date.getTime())) return null
        
        return date.toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      } catch (error) {
        console.error('날짜 파싱 오류:', error)
        return null
      }
    }

    // 마지막 로그인 시간 포맷팅
    const formatLastLogin = (dateString) => {
      if (!dateString) return null
      
      try {
        const date = new Date(dateString)
        if (isNaN(date.getTime())) return null
        
        const now = new Date()
        const diffMs = now - date
        const diffMins = Math.floor(diffMs / (1000 * 60))
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
        
        if (diffMins < 1) return '방금 전'
        if (diffMins < 60) return `${diffMins}분 전`
        if (diffHours < 24) return `${diffHours}시간 전`
        if (diffDays < 7) return `${diffDays}일 전`
        
        return date.toLocaleDateString('ko-KR', {
          month: 'short',
          day: 'numeric'
        })
      } catch (error) {
        console.error('로그인 시간 파싱 오류:', error)
        return null
      }
    }

    // 활동 내역 시간 포맷팅
    const formatActivityTime = (dateString) => {
      if (!dateString) return '시간 정보 없음'
      
      try {
        const date = new Date(dateString)
        if (isNaN(date.getTime())) return '시간 정보 없음'
        
        const now = new Date()
        const diffMs = now - date
        const diffMins = Math.floor(diffMs / (1000 * 60))
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
        
        if (diffMins < 1) return '방금 전'
        if (diffMins < 60) return `${diffMins}분 전`
        if (diffHours < 24) return `${diffHours}시간 전`
        if (diffDays < 7) return `${diffDays}일 전`
        
        return date.toLocaleDateString('ko-KR', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      } catch (error) {
        console.error('활동 시간 파싱 오류:', error)
        return '시간 정보 없음'
      }
    }

    // 활동 타입별 아이콘 반환
    const getActivityIcon = (type) => {
      const iconMap = {
        'project_created': 'add_circle',
        'project_updated': 'edit',
        'project_published': 'publish',
        'project_deleted': 'delete',
        'project_duplicated': 'content_copy',
        'file_uploaded': 'cloud_upload',
        'file_updated': 'edit',
        'code_updated': 'code',
        'login': 'login',
        'logout': 'logout'
      }
      return iconMap[type] || 'info'
    }

    // 활동 타입별 색상 반환
    const getActivityColor = (type) => {
      const colorMap = {
        'project_created': 'primary',
        'project_updated': 'blue',
        'project_published': 'positive',
        'project_deleted': 'negative',
        'project_duplicated': 'orange',
        'file_uploaded': 'teal',
        'file_updated': 'indigo',
        'code_updated': 'cyan',
        'login': 'green',
        'logout': 'grey'
      }
      return colorMap[type] || 'grey'
    }

    // 프로젝트를 활동 내역으로 변환
    const convertProjectsToActivities = (projects) => {
      if (!projects || projects.length === 0) return []
      
      return projects.map(project => {
        let activityType = 'project_created'
        let description = `프로젝트 "${project.name}"을 생성했습니다`
        
        // 프로젝트 상태에 따라 활동 타입 결정
        if (project.status === 'published') {
          activityType = 'project_published'
          description = `프로젝트 "${project.name}"을 게시했습니다`
        } else if (project.updatedAt && project.createdAt && 
                  new Date(project.updatedAt) > new Date(project.createdAt)) {
          activityType = 'project_updated'
          description = `프로젝트 "${project.name}"을 수정했습니다`
        }
        
        return {
          id: project.id,
          type: activityType,
          description: description,
          createdAt: project.updatedAt || project.createdAt,
          projectId: project.id,
          projectName: project.name,
          projectStatus: project.status
        }
      }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }

    // 최근 활동 내역 조회 (실제 API 사용)
    const fetchRecentActivities = async () => {
      activitiesLoading.value = true
      try {
        // 프로젝트 데이터 먼저 가져오기
        await projectStore.fetchProjects()
        
        // 실제 활동 로그 API 호출 - 5개만 가져오기
        const response = await api.get('/activities/recent?limit=5')
        recentActivities.value = response.data || []
        
        console.log('활동 내역 로드 완료:', recentActivities.value)
      } catch (error) {
        console.error('활동 내역 조회 오류:', error)
        
        // API 실패 시 프로젝트 기반으로 대체 - 5개만 표시
        try {
          const activities = convertProjectsToActivities(projectStore.projects)
          recentActivities.value = activities.slice(0, 5)
        } catch (fallbackError) {
          console.error('대체 데이터 생성 실패:', fallbackError)
          recentActivities.value = []
        }
      } finally {
        activitiesLoading.value = false
      }
    }

    // 프로젝트 클릭 시 해당 프로젝트로 이동 (사용하지 않으므로 제거)
    // const goToProject = (projectId) => {
    //   router.push(`/edit/${projectId}`)
    // }

             // 아바타 URL 생성 함수
    const getAvatarUrl = (avatarPath) => {
      if (!avatarPath) return '';
      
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

    // 사용자 정보 초기화
    const initializeUserData = () => {
      if (auth.user) {
        profileForm.name = auth.user.name || ''
        profileForm.email = auth.user.email || ''
      }
    }

    // 프로필 업데이트
    const updateProfile = async () => {
      if (!profileForm.name.trim() || !profileForm.email.trim()) {
        $q.notify({
          type: 'negative',
          message: '이름과 이메일을 입력해주세요.'
        })
        return
      }

      profileLoading.value = true
      try {
        const success = await auth.updateProfile({
          name: profileForm.name,
          email: profileForm.email
        })

        if (success) {
          $q.notify({
            type: 'positive',
            message: '프로필이 성공적으로 업데이트되었습니다.'
          })
        } else {
          $q.notify({
            type: 'negative',
            message: auth.error || '프로필 업데이트에 실패했습니다.'
          })
        }
      } catch (error) {
        $q.notify({
          type: 'negative',
          message: '프로필 업데이트 중 오류가 발생했습니다.'
        })
      } finally {
        profileLoading.value = false
      }
    }

    // 비밀번호 변경
    const changePassword = async () => {
      if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
        $q.notify({
          type: 'negative',
          message: '모든 필드를 입력해주세요.'
        })
        return
      }

      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        $q.notify({
          type: 'negative',
          message: '새 비밀번호가 일치하지 않습니다.'
        })
        return
      }

      if (passwordForm.newPassword.length < 8) {
        $q.notify({
          type: 'negative',
          message: '새 비밀번호는 8자 이상이어야 합니다.'
        })
        return
      }

      passwordLoading.value = true
      try {
        // 비밀번호 변경 API 호출 (auth store에 추가 필요)
        $q.notify({
          type: 'positive',
          message: '비밀번호가 성공적으로 변경되었습니다.'
        })

        // 폼 초기화
        passwordForm.currentPassword = ''
        passwordForm.newPassword = ''
        passwordForm.confirmPassword = ''
      } catch (error) {
        $q.notify({
          type: 'negative',
          message: '비밀번호 변경에 실패했습니다.'
        })
      } finally {
        passwordLoading.value = false
      }
    }

         // 앱 설정 저장
    const saveAppSettings = async () => { 
      try {
        settingsLoading.value = true; // 로딩 시작

        // 실제 저장 작업이 있다면 여기에 추가
        // await someApiCallToSaveSettings();

        // 알림 표시
        $q.notify({
          type: 'warning',
          message: '아직 준비 중인 기능입니다.',
          icon: 'warning', // val 대신 기본 아이콘 사용
          position: 'top'
        });
      } finally {
        settingsLoading.value = false; // 로딩 종료
      }
    
      // settingsLoading.value = true
      // try {
      //   // 설정 저장 API 호출
      //   await new Promise(resolve => setTimeout(resolve, 1000)) // 시뮬레이션

      //   $q.notify({
      //     type: 'positive',
      //     message: '설정이 저장되었습니다.'
      //   })
      // } catch (error) {
      //   $q.notify({
      //     type: 'negative',
      //     message: '설정 저장에 실패했습니다.'
      //   })
      // } finally {
      //   settingsLoading.value = false
      // }
    }

    // 프로필 사진 업데이트
    const updateAvatar = async () => {
      if (!avatarFile.value) return

      avatarLoading.value = true
      try {
        // 프로필 사진 업로드 API 호출
        const response = await auth.uploadAvatar(avatarFile.value)

        if (response.avatarUrl) {
          // 사용자 정보 업데이트
          await auth.updateProfile({ avatar: response.avatarUrl })

          // 사용자 정보 새로고침 (API 직접 호출)
          try {
            const profileResponse = await authApi.getProfile()
            auth.user = profileResponse.user
          } catch (profileError) {
            console.warn('프로필 정보 새로고침 실패:', profileError)
          }

          $q.notify({
            type: 'positive',
            message: '프로필 사진이 성공적으로 업데이트되었습니다.'
          })

          editAvatar.value = false
          avatarFile.value = null
          avatarPreview.value = ''
        } else {
          throw new Error('업로드 응답에 아바타 URL이 없습니다.')
        }
      } catch (error) {
        console.error('프로필 사진 업데이트 실패:', error)
        $q.notify({
          type: 'negative',
          message: '프로필 사진 업데이트에 실패했습니다: ' + (error.message || '알 수 없는 오류')
        })
      } finally {
        avatarLoading.value = false
      }
    }

    // 계정 삭제
    const deleteAccount = async () => {
      deleteLoading.value = true
      try {
        // 계정 삭제 API 호출
        await new Promise(resolve => setTimeout(resolve, 1000)) // 시뮬레이션

        $q.notify({
          type: 'positive',
          message: '계정이 삭제되었습니다.'
        })

        auth.logout()
        router.push('/signin')
      } catch (error) {
        $q.notify({
          type: 'negative',
          message: '계정 삭제에 실패했습니다.'
        })
      } finally {
        deleteLoading.value = false
        showDeleteConfirm.value = false
      }
    }

    // 다크 모드 토글 (간단한 버전)
    const toggleDarkMode = (value) => {
      console.log('Toggling dark mode to:', value)

      // Quasar 다크모드 직접 설정
      $q.dark.set(value)

      // 로컬스토리지에 저장
      localStorage.setItem('darkMode', value.toString())
      localStorage.setItem('userSetDarkMode', 'true')

      // 알림 표시
      // $q.notify({
      //   type: 'positive',
      //   message: value ? '다크 모드가 활성화되었습니다.' : '라이트 모드가 활성화되었습니다.',
      //   icon: value ? 'dark_mode' : 'light_mode',
      //   position: 'top'
      // })
    }

    // 네비게이션
    const createNewProject = () => {
      router.push('/create')
    }

    const goToTemplates = () => {
      router.push('/templates')
    }



         // 이미지 로딩 성공 핸들러
     const handleImageLoad = () => {
       console.log('프로필 이미지 로딩 성공!')
       imageLoadError.value = false
     }

                      // 이미지 로딩 실패 핸들러
      const handleImageError = (error) => {
        console.error('프로필 이미지 로딩 실패:', error)
        console.log('시도한 URL:', getAvatarUrl(auth.user?.avatar))

        // 이미지 로딩 실패 상태 설정
        imageLoadError.value = true

        // 이미지 로딩 실패 시 사용자에게 알림
        $q.notify({
          type: 'warning',
          message: '프로필 이미지를 불러올 수 없습니다. 기본 아이콘이 표시됩니다.',
          position: 'top',
          timeout: 3000
        })
      }

     // 이미지 URL 테스트 함수
     const testImageUrl = async () => {
       const url = getAvatarUrl(auth.user?.avatar)
       console.log('테스트할 URL:', url)

       try {
         const response = await fetch(url, { method: 'HEAD' })
         console.log('이미지 접근 결과:', response.status, response.statusText)

         if (response.ok) {
           $q.notify({
             type: 'positive',
             message: '이미지에 정상적으로 접근할 수 있습니다.'
           })
         } else {
           $q.notify({
             type: 'negative',
             message: `이미지 접근 실패: ${response.status} ${response.statusText}`
           })
         }
       } catch (error) {
         console.error('이미지 접근 테스트 실패:', error)
         $q.notify({
           type: 'negative',
           message: '이미지 접근 테스트 실패: ' + error.message
         })
       }
     }

     // 아바타 파일 변경 감지
     const handleAvatarChange = (file) => {
      if (file) {
        // 파일 크기 검증 (5MB 이하)
        if (file.size > 5 * 1024 * 1024) {
          $q.notify({
            type: 'negative',
            message: '파일 크기는 5MB 이하여야 합니다.'
          })
          avatarFile.value = null
          return
        }

        // 이미지 파일 타입 검증
        if (!file.type.startsWith('image/')) {
          $q.notify({
            type: 'negative',
            message: '이미지 파일만 선택할 수 있습니다.'
          })
          avatarFile.value = null
          return
        }

        const reader = new FileReader()
        reader.onload = (e) => {
          avatarPreview.value = e.target.result
        }
        reader.readAsDataURL(file)
      }
    }

    // 컴포넌트 마운트 시 데이터 로드
    onMounted(async () => {
      if (auth.isAuthenticated) {
        // 프로젝트 데이터 먼저 로드
        await projectStore.fetchProjects()
        // 그 다음 활동 내역 로드
        await fetchRecentActivities()
      }
      
      // 다크모드 상태 복원
      const savedDarkMode = localStorage.getItem('darkMode')
      if (savedDarkMode !== null) {
        isDarkMode.value = savedDarkMode === 'true'
        toggleDarkMode(isDarkMode.value)
      }
    })

    return {
      // 상태
      profileLoading,
      passwordLoading,
      settingsLoading,
      avatarLoading,
      deleteLoading,
      editAvatar,
      showDeleteConfirm,
      avatarFile,
      avatarPreview,
      isDarkMode,
      imageLoadError,
      activitiesLoading,

                           // 데이터
        profileForm,
        passwordForm,
        appSettings,
        recentActivities,
        user: auth.user,
        projectCount,

             // 메서드
        updateProfile,
        changePassword,
        saveAppSettings,
        updateAvatar,
        deleteAccount,
        toggleDarkMode,
        createNewProject,
        goToTemplates,
        handleAvatarChange,
        getAvatarUrl,
        handleImageLoad,
        handleImageError,
        testImageUrl,
        formatDate,
        formatLastLogin,
        formatActivityTime,
        getActivityIcon,
        getActivityColor,
        fetchRecentActivities,
        onToggle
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

/* 일반 input */
input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

/* 브라우저 자동완성 적용 시 */
// :deep(input:-webkit-autofill,
// input:-weebkit-autofill:hover,
// input:-weebkit-autofill:focus,
// input:-weebkit-autofill:active,
// ) {
//   -webkit-box-shadow: 0 0 0px 1000px red inset !important;
//   box-shadow: 0 0 0px 1000px #f0f8ff inset;
//   -webkit-text-fill-color: #333;
//   transition: background-color 5000s ease-in-out 0s;
// }

:deep(input:-moz-autofill) {
  box-shadow: 0 0 0px 1000px #f0f8ff inset;
  -moz-text-fill-color: #333;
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
  
  .avatar-dialog,
  .delete-dialog {
    min-width: 400px;
    border-radius: 16px;
    background: rgba(45, 45, 45, 0.95) !important;
    color: #ecf0f1 !important;
  }
}

.profile-page {
  background: rgba(255, 255, 255, 0.5) 0%;
  min-height: 100vh;
  padding: 20px;
}

.page-header {
  margin-bottom: 30px;
}

.header-content {
  backdrop-filter: blur(20px);
  border-radius: 20px 20px 0 0;
  padding: 20px 30px;
  border: 1px solid rgba(255, 255, 255);
  text-align: center;
}

.page-title {
    color: rgb(0, 0, 0);
    font-size: 40px;
    font-weight: 700;
    margin: 0;
  }

.page-subtitle {
  color: rgba(70, 70, 70, 0.8);
    font-size: 16px;
    margin: 0;
  }

.profile-content {
  margin-bottom: 30px;
}

.profile-card {
  border-radius: 16px;
  border: none;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95);
  margin-bottom: 20px;
}

.profile-header {
  text-align: center;
  padding: 30px;
}

.profile-avatar {
  position: relative;
  display: inline-block;
  margin-bottom: 20px;
}

.group-header{
  display:flex;
  justify-content: space-between;
  align-items: center;
}

.btns-color{
  margin-top:-10px;
  background-color: rgb(4, 0, 154,0.7);
  color:white;
}

.edit-avatar-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.profile-name {
  font-size: 24px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 8px 0;
}

.profile-email {
  font-size: 16px;
  color: #7f8c8d;
  margin: 0 0 20px 0;
}

.profile-stats {
  display: flex;
  justify-content: center;
  gap: 30px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: rgb(4, 0, 154, 0.7);
}

.stat-label {
  font-size: 14px;
  color: #7f8c8d;
}

.profile-details {
  padding: 20px 30px;
  background: #f8f9fa;
  border-radius: 0 0 16px 16px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #2c3e50;

  &:last-child {
    margin-bottom: 0;
  }
}

.quick-actions-card {
  border-radius: 16px;
  border: none;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95);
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

.quick-actions {
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 12px;
}


.settings-card,
.app-settings-card,
.activity-card {
  border-radius: 16px;
  border: none;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95);
  margin-bottom: 20px;
}

.settings-content {
  padding: 30px;
}

.app-settings-content{
  padding: 30px  30px px 30px;
}
.app-settings-card{
  margin-top:20px;
}

.setting-group {
  h4 {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
    margin: 0 0 16px 0;
  }
}

.delete-btn{
  color:red;
  background:#fff;
  border: 2px solid red;
}

.setting-input {
  margin-bottom: 16px;
}

.setting-separator {
  margin: 30px 0;
  background: rgba(102, 126, 234, 0.2);
}

.theme-setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: rgba(119, 172, 241, 0.1);
  border-radius: 12px;
  margin-bottom: 16px;
}

.theme-option {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #2c3e50;
  font-weight: 500;
}

// 빠른 액션
.qick-action-btns{
  border-radius: 12px;
}

.new-project-btn{
  background-color: rgb(4, 0, 154,0.3);
}

.temp-select-btn{
  background-color: rgb(62, 219, 240,0.3);
}

.test-alarm-add{
  background-color: rgb(192, 254, 252,0.3);
}

.body--dark .theme-option {
  color: #ecf0f1;
}

.body--dark .profile-page {
  background: transparent;
}

.body--dark .profile-card,
.body--dark .settings-card,
.body--dark .app-settings-card,
.body--dark .activity-card,
.body--dark .quick-actions-card {
  background: rgba(45, 45, 45, 0.95);
  color: #ecf0f1;
}

.body--dark{
  .header-content{
    border:none;
  }
  .page-title {
    color: #ecf0f1 !important;
    border: none;
  }
  .page-subtitle {
  color: rgba(236, 240, 241, 0.8);
  }

  .profile-name {
    color: #cfcfcf;
  }
  .edit-avatar-btn{
    background:rgb(10, 10, 10);
  }
  .stat-number{
    color:rgb(4, 0, 154, 0.4);
  }
  .group-header{
    h4{
      color: #cfcfcf;
    }
  }

  .card-header{
    background: rgb(119, 172, 241, 0.5);
    h3{
      color:rgb(234, 234, 234);
    }
  }

  .profile-details{
    background: rgb(35, 35, 35, 0.95);
    span{
      color:#808080;
    }
  }

  .activity-text {
    color: #cfcfcf;
  }
  .btns-color{
    background-color: rgb(62, 219, 240,0.5);
    color:#cfcfcf;
  }

  
  .delete-btn{
    color:#fff;
    font-weight: 700;
    border:none;
    background:rgb(255, 0, 0,0.8);
  }
}


.body--dark .theme-setting {
  background: rgba(119, 172, 241, 0.2);
}

.activity-content {
  padding: 20px 30px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);

  &:last-child {
    border-bottom: none;
  }
}

.activity-info {
  flex: 1;
}

.activity-text {
    font-size: 14px;
  color: #2c3e50;
  margin-bottom: 4px;
}

.activity-time {
  font-size: 12px;
    color: #7f8c8d;
}

  .avatar-dialog,
  .delete-dialog {
    min-width: 400px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.95) !important;
    color: #3a3a3a !important;
  }

  .avatar-upload {
    padding: 20px;
  }

  .avatar-input {
    margin-bottom: 20px;
  }

  .avatar-preview {
    text-align: center;
    margin-top: 20px;

    img {
      max-width: 200px;
      max-height: 200px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
  }

  .avatar-upload {
    padding: 20px;
  }

  .avatar-input {
    margin-bottom: 20px;
  }

  .avatar-preview {
    text-align: center;
    margin-top: 20px;

    img {
      max-width: 200px;
      max-height: 200px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  }

.dialog-header {
  background: rgb(4, 0, 154, 0.6);
  color: white;
  border-radius: 16px 16px 0 0;

  h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }
}

.avatar-upload {
  padding: 20px;
}

.avatar-input {
  margin-bottom: 20px;
}

.avatar-preview {
  text-align: center;
  margin-top: 20px;

  img {
    max-width: 200px;
    max-height: 200px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

.delete-warning {
  text-align: center;
  padding: 20px;

  p {
    margin: 8px 0;
    color: #2c3e50;
  }
}

.dialog-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding: 20px;
}

.no-activities {
  text-align: center;
  padding: 40px 20px;
  color: #7f8c8d;

  .q-icon {
    margin-bottom: 16px;
  }

  p {
    margin: 8px 0;
    font-size: 14px;
  }
}

.activity-card .card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.view-project-btn {
  margin-left: 8px;
  font-size: 12px;
  padding: 2px 8px;
  min-height: 20px;
}

.activity-text {
  font-size: 14px;
  color: #2c3e50;
  margin-bottom: 4px;
}

// 반응형 디자인
@media (max-width: 768px) {
  .profile-page {
    padding: 15px;
  }

  .page-title {
    font-size: 24px;
  }

  .profile-stats {
    flex-direction: column;
    gap: 20px;
  }

  .settings-content,
  .app-settings-content {
    padding: 20px;
  }

  .avatar-dialog,
  .delete-dialog {
    min-width: 90vw;
  }
}

@media (max-width:480px){
  .page-title{
    font-size: 30px;
  }
  .page-subtitle{
    font-size: 15px;
  }
  .profile-content{
    margin: 5px 20px;
  }
  .theme-option{
    font-size: 11px;
  }
}
</style>
