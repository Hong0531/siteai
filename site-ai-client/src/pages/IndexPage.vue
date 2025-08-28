<template>
  <q-page class="dashboard-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div v-if="auth?.isAuthenticated" class="header-content">
        <div class="welcome-section">
          <h1 class="welcome-title">새로운 디자인을 시작해 보세요.</h1>
          <p class="welcome-subtitle">AI와 함께 사이트 만들기</p>
        </div>
        <div class="header-actions animated-fadein">
          <q-btn
            label="새 프로젝트"
            class="create-btn"
            @click="createNewProject"
          >
            <q-icon name="add" class="hover-icon" />
          </q-btn>
        </div>
      </div>
      <div v-else class="header-content">
        <div class="welcome-section else-wel-section">
          <h3 class="welcome-title">지금 시작해보세요.</h3>
          <p class="else-welcome-sub welcome-subtitle">무료로 AI 웹사이트 빌더를 체험해보세요.</p>
        </div>
        <div class="cta-buttons animated-fadein">
          <q-btn 
            flat
            label="무료로 시작하기" 
            @click="goToSignup"
            icon="rocket_launch"
            class="cta-primary-btn"
          />
          <q-btn 
            flat
            label="자세히 알아보기" 
            @click="goToLogin"
            icon="info"
            class="cta-secondary-btn"
          />
        </div>
      </div>
    </div>

    <!-- 통계 카드 섹션 -->
      <div v-if="auth?.isAuthenticated" class="stats-section">
        <div class="stat-cards">
        <div class="col-12 col-sm-6">
          <q-card class="stat-card total-projects">
            <q-card-section class="stat-content">
              <div class="stat-icon">
                <q-icon name="folder" />
              </div>
              <div class="stat-info">
                <div class="stat-label">총 프로젝트</div>
                <div class="stat-number">
                  <q-spinner v-if="isStatsLoading" color="primary" size="sm" />
                  <span v-else>{{ stats.totalProjects }}</span>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>

          <div class="col-12 col-sm-6">
            <q-card class="stat-card active-projects">
              <q-card-section class="stat-content">
                <div class="stat-icon">
                  <q-icon name="play_circle" />
                </div>
                <div class="stat-info">
                  <div class="stat-label">내 게시된 프로젝트</div>
                  <div class="stat-number">
                    <q-spinner v-if="isStatsLoading" color="primary" size="sm" />
                    <span v-else>{{ stats.activeProjects }}</span>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

        <div class="col-12 col-sm-6">
          <q-card class="stat-card totalViews">
            <q-card-section class="stat-content">
              <div class="stat-icon">
                <q-icon name="visibility" />
              </div>
              <div class="stat-info">
                <div class="stat-label">총 조회수</div>
                <div class="stat-number">
                  <q-spinner v-if="isStatsLoading" color="primary" size="sm" />
                  <span v-else>{{ formatViews(stats.totalViews) }}</span>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
<!--
        <div class="col-12 col-sm-6">
          <q-card class="stat-card aiUsage">
            <q-card-section class="stat-content">
              <div class="stat-icon">
                <q-icon name="insights" />
              </div>
              <div class="stat-info">
                <div class="stat-label">AI 사용률</div>
                <div class="stat-number">
                  <q-spinner v-if="isStatsLoading" color="primary" size="sm" />
                  <span v-else>{{ stats.aiUsage }}%</span>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div> -->
      </div>
    </div>
  
    <!-- 메인 컨텐츠 섹션 -->
    <div class="main-content">
      <div class="row q-col-gutter-lg">
        <!-- 왼쪽 컬럼 -->
        <div class="col-12 col-lg-8">
          <!-- 최근 프로젝트 -->
          <div class="recent-projects-section">
            <div class="section-header">
              <h3>{{ auth?.isAuthenticated ? '최근 프로젝트' : '서비스 소개' }}</h3>
            </div>
            
            <div v-if="isLoading" class="loading-state">
              <q-spinner size="24px" color="primary" />
              <span>프로젝트를 불러오는 중...</span>
            </div>
                         <div v-if="auth?.isAuthenticated">
               <div v-if="recentProjects.length > 0" class="projects-grid">
                 <div 
                   v-for="project in recentProjects" 
                   :key="project.id" 
                   class="project-item"
                 >
                     <div class="project-info">
                       <div class="project-avatar">
                         <q-avatar :color="project.color" text-color="white" size="48px">
                           {{ project.name.charAt(0) }}
                         </q-avatar>
                       </div>
                       <div class="project-details">
                         <div class="project-name">{{ project.name }}</div>
                         <div class="project-meta">
                           <div class="project-status">
                             <q-badge :color="getStatusColor(project.status)" :label="getStatusText(project.status)" />
                         </div>
                            <span class="project-date">{{ project.lastModified }}</span>
                            <span class="project-views q-ml-sm">
                              👁️ {{ formatViews(project.viewCount || project.viewcount) }}
                            </span>
                         </div>
                         <div class="project-description">{{ project.description }}</div>
                       </div>
                     </div>
                     <div class="project-actions">
                       <q-btn 
                         flat 
                         round 
                         icon="edit" 
                         size="sm" 
                         @click.stop="editProject(project.id)"
                         title="편집하기"
                       />
                       <q-btn 
                         flat 
                         round 
                         icon="visibility" 
                         size="sm" 
                         @click.stop="viewProject(project.id)"
                         title="보기"
                       />
                     </div>
                   </div>
               </div>
               <div v-else class="no-projects">
                 <q-icon name="folder_open" size="48px" color="grey-5" />
                 <p>프로젝트가 없습니다</p>
                 <q-btn 
                   class="new-create-project-btn"
                   label="새 프로젝트 만들기" 
                   @click="createNewProject"
                   icon="add"
                 />
               </div>
             </div>
             
             <!-- 로그인하지 않은 사용자를 위한 서비스 소개 -->
             <div v-else class="service-intro">
               <div class="features-grid">
                 <div class="feature-item">
                   <div class="feature-icon-large">
                     <q-icon name="auto_awesome" size="48px" color="primary" />
                   </div>
                   <div class="feature-content">
                     <h4>AI 기반 생성</h4>
                     <p>자연어로 원하는 웹사이트를 설명하면 AI가 자동으로 코드를 생성합니다</p>
                   </div>
                 </div>
                 
                 <div class="feature-item">
                   <div class="feature-icon-large">
                     <q-icon name="palette" size="48px" color="secondary" />
                   </div>
                   <div class="feature-content">
                     <h4>다양한 템플릿</h4>
                     <p>포트폴리오, 비즈니스, 블로그 등 다양한 용도의 템플릿을 제공합니다</p>
                   </div>
                 </div>
                 
                 <div class="feature-item">
                   <div class="feature-icon-large">
                     <q-icon name="devices" size="48px" color="accent" />
                   </div>
                   <div class="feature-content">
                     <h4>반응형 디자인</h4>
                     <p>모든 기기에서 완벽하게 작동하는 반응형 웹사이트를 자동으로 생성합니다</p>
                   </div>
                 </div>
                 
                 <div class="feature-item">
                   <div class="feature-icon-large">
                     <q-icon name="speed" size="48px" color="positive" />
                   </div>
                   <div class="feature-content">
                     <h4>빠른 개발</h4>
                     <p>기존 방식 대비 10배 빠른 웹사이트 개발이 가능합니다</p>
                   </div>
                 </div>
               </div>
               
               
             </div>
          </div>


        </div>

        <!-- 오른쪽 컬럼 -->
        <div class="col-12 col-lg-4">
          <!-- 빠른 액션 -->
          <q-card flat class="content-card qick-action-section">
            <q-card-section class="card-header">
              <div class="card-title">
                <q-icon name="flash_on" class="title-icon" />
                <span>빠른 액션</span>
              </div>
            </q-card-section>

            <q-card-section class="quick-actions">
              <!-- 로그인한 사용자에게는 기존 액션 표시 -->
              <template v-if="auth?.isAuthenticated">
                <q-btn
                  icon="add_circle"
                  icon-class="custom-icons"
                  label="새 프로젝트"
                  content-class="btn-content"
                  class="action-btn new-project-btn"
                  @click="createNewSite"
                />
                <q-btn
                  icon="content_copy"
                  icon-class="ustom-icons"
                  label="템플릿 선택"
                  content-class="btn-content"
                  class="action-btn temp-select-btn"
                  @click="selectTemplate"
                />
              </template>

              <!-- 로그인하지 않은 사용자에게는 로그인/회원가입 액션 표시 -->
              <template v-else>
                <q-btn
                  icon="login"
                  icon-class="custom-icons"
                  label="로그인"
                  content-class="btn-content"
                  class="action-btn login-action-btn"
                  @click="goToLogin"
                />
                <q-btn
                  icon="person_add"
                  icon-class="custom-icons"
                  label="회원가입"
                  content-class="btn-content"
                  class="action-btn signup-action-btn"
                  @click="goToSignup"
                />
              </template>

              <!-- <q-btn
                icon="upload"
                icon-class="custom-icons"
                label="파일 업로드"
                content-class="btn-content"
                class="action-btn file-up-btn"
                @click="uploadFile"
              /> -->
              <!-- 숨김 파일 입력 -->
              <input
                ref="fileInputRef"
                type="file"
                style="display:none"
                @change="onFileChange"
              />

              <!-- 업로드 진행 표시 -->
              <div v-if="isUploading" class="q-mt-sm">
                <q-linear-progress :value="uploadProgress / 100" color="primary" stripe rounded />
                <div class="text-caption" style="margin-top:6px;">{{ uploadProgress }}%</div>
              </div>

              <!-- 업로드 에러 표시 -->
              <div v-if="uploadError" class="text-negative" style="margin-top:8px;">{{ uploadError }}</div>

              <!-- 업로드된 파일 목록 (간단 스모크) -->
              <div v-if="uploadedFiles.length" class="q-mt-md">
                <div class="text-subtitle2" style="margin-bottom:6px;">최근 업로드</div>
                <q-list dense bordered separator>
                  <q-item v-for="f in uploadedFiles" :key="f.key">
                    <q-item-section avatar>
                      <q-icon :name="f.icon" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ f.name }}</q-item-label>
                      <q-item-label caption>{{ f.sizeLabel }}</q-item-label>
                    </q-item-section>
                    <q-item-section side v-if="f.id">
                      <q-btn flat dense icon="download" @click="downloadFile(f)" />
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
            </q-card-section>
          </q-card>

          <RecentActivity />

          <!-- AI 팁 -->
          <q-card flat class="content-card tip-card">
            <q-card-section class="card-header">
              <div class="card-title">
                <q-icon name="lightbulb" class="title-icon" />
                <span>AI 팁</span>
              </div>
            </q-card-section>

            <q-card-section class="tip-content">
              <div class="tip-text">
                "AI에게 원하는 결과를 얻으려면 요청을 최대한 구체적으로 작성하는 것이 중요합니다. 단순히 '모던한 포트폴리오 사이트'라고 입력하는 것보다, '블랙 앤 화이트 색감을 활용한 개발자 포트폴리오 사이트'처럼 구체적인 스타일과 목적을 함께 제시하면 훨씬 더 원하는 결과에 가까운 답변을 받을 수 있습니다."
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
                <!-- 템플릿 -->
          <q-card v-if="auth?.isAuthenticated" flat class="temp-content content-card">
            <q-card-section class="card-header">
              <div class="section-header temp-title">
                <h3>템플릿</h3>
              </div>
            </q-card-section>

            <q-card-section class="templates-section">
              <div class="templates-grid">
                <!-- 포트폴리오 템플릿 -->
                <div class="template-card" @click="previewTemplate('portfolio')">
                  <div class="template-preview portfolio-preview">
                    <q-icon name="person" size="32px" color="white" />
                  </div>
                  <div class="template-info">
                    <h4>포트폴리오</h4>
                    <p>개인 포트폴리오 사이트</p>
                  </div>
                </div>

                <!-- 비즈니스 템플릿 -->
                <div class="template-card" @click="previewTemplate('business')">
                  <div class="template-preview business-preview">
                    <q-icon name="business" size="32px" color="white" />
                  </div>
                  <div class="template-info">
                    <h4>비즈니스</h4>
                    <p>기업 웹사이트</p>
                  </div>
                </div>

                <!-- 블로그 템플릿 -->
                <div class="template-card" @click="previewTemplate('blog')">
                  <div class="template-preview blog-preview">
                    <q-icon name="article" size="32px" color="white" />
                  </div>
                  <div class="template-info">
                    <h4>블로그</h4>
                    <p>개인 블로그 사이트</p>
                  </div>
                </div>
              </div>

              <!-- 더보기 버튼 -->
              <div class="templates-more">
                <q-btn 
                  color="primary" 
                  outline 
                  label="템플릿 더보기" 
                  @click="goToTemplates"
                  icon="arrow_forward"
                  class="more-templates-btn"
                />
              </div>
            </q-card-section>
          </q-card>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useQuasar } from 'quasar'
import RecentActivity from '@/components/RecentActivity.vue'
import { projectApi } from '@/services/projectApi'
import api from '@/services/api'
import { useProjectStore } from '@/stores/project'

export default defineComponent({
  name: 'IndexPage',

  setup() {
    const router = useRouter()
    const auth = useAuthStore()
    const $q = useQuasar()

    // auth 객체가 초기화되지 않았을 때를 대비한 기본값 설정
    if (!auth) {
      console.warn('Auth store가 초기화되지 않았습니다.')
    }

    // 더미 데이터 제거 - 초기값을 0으로 설정
    const stats = ref({
      totalProjects: 0,
      activeProjects: 0,
      totalViews: 0
    })
    const recentProjects = ref([])
    const isLoading = ref(false)
    const isStatsLoading = ref(false)
    const isAuthReady = ref(false)
    const error = ref('')

    // auth 객체가 준비되었는지 확인하는 함수
    const checkAuthReady = () => {
      if (auth && typeof auth.isAuthenticated !== 'undefined') {
        isAuthReady.value = true
        return true
      }
      return false
    }

    // 실제 프로젝트 데이터 가져오기 (로그인한 사용자만)
    const fetchRecentProjects = async () => {
      // auth가 준비되지 않았거나 로그인하지 않은 경우 빈 배열로 설정
      if (!checkAuthReady() || !auth?.isAuthenticated) {
        recentProjects.value = []
        return
      }

      try {
        isLoading.value = true
        error.value = ''
        
                 // publications 테이블에서 프로젝트 데이터 가져오기
         const response = await projectApi.getProjects({ limit: 3, sort: 'updatedAt' })
         if (response.projects && response.projects.length > 0) {
           recentProjects.value = response.projects
             .slice(0, 3) // 최대 3개까지만 표시
             .map(project => ({
               id: project.id,
               name: project.name || '제목 없음',
               type: project.type || '웹사이트',
               lastModified: formatDate(project.updatedAt || project.createdAt),
               color: getProjectColor(project.type),
               description: project.description || '설명이 없습니다.',
               status: project.status || 'active',
               // publications 테이블의 viewCount 필드 사용
               viewcount: project.viewCount || project.viewcount || 0,
               thumbnail: project.thumbnail || null
             }))
         } else {
           recentProjects.value = []
         }
      } catch (err) {
        console.error('프로젝트 로딩 실패:', err)
        error.value = '프로젝트를 불러오는데 실패했습니다.'
        recentProjects.value = []
      } finally {
        isLoading.value = false
      }
    }

    // 전체 프로젝트 통계 데이터 가져오기 (로그인 여부에 따라 다르게 처리)
    const fetchProjectStats = async () => {
      try {
        isStatsLoading.value = true
        
        if (checkAuthReady() && auth?.isAuthenticated) {
          // 로그인한 사용자: 자신의 프로젝트 통계만 가져오기
          const response = await projectApi.getProjects({ limit: 10000 })
          const userProjects = response.projects || []
          
          const totalProjects = userProjects.length
          const activeProjects = userProjects.filter(p => p.status === 'published').length
                     // publications 테이블의 viewCount 필드 사용
           const totalViews = userProjects.reduce((sum, p) => sum + (p.viewCount || p.viewcount || 0), 0)
          
          stats.value = {
            totalProjects,
            activeProjects,
            totalViews
          }
          
          console.log('사용자 프로젝트 통계 업데이트됨:', stats.value)
        } else {
          // 로그인하지 않은 사용자: 전체 유저의 프로젝트 통계 가져오기
          try {
            const response = await api.get('/projects/stats')
            
            if (response.data) {
              // 서버에서 계산된 통계 사용
              stats.value = {
                totalProjects: response.data.totalProjects || 0,
                activeProjects: response.data.publishedProjects || 0,
                totalViews: response.data.totalViews || 0
              }
            } else {
              // 서버 통계가 없는 경우 클라이언트에서 계산
              const projectsResponse = await api.get('/projects', {
                params: {
                  limit: 10000,
                  sort: 'createdAt'
                }
              })
              
              const allProjects = projectsResponse.data?.projects || projectsResponse.data || []
              
              const totalProjects = allProjects.length
              const activeProjects = allProjects.filter(p => p.status === 'published').length
                             // publications 테이블의 viewCount 필드 사용
               const totalViews = allProjects.reduce((sum, p) => sum + (p.viewCount || p.viewcount || 0), 0)
              
              stats.value = {
                totalProjects,
                activeProjects,
                totalViews
              }
            }
            
            console.log('전체 프로젝트 통계 업데이트됨:', stats.value)
          } catch (err) {
            console.error('전체 통계 로딩 실패:', err)
            // 에러 시 기본값 유지 (0으로 설정)
            stats.value = {
              totalProjects: 0,
              activeProjects: 0,
              totalViews: 0
            }
          }
        }
        
      } catch (err) {
        console.error('통계 로딩 실패:', err)
        // 에러 시 기본값 유지 (0으로 설정)
        stats.value = {
          totalProjects: 0,
          activeProjects: 0,
          totalViews: 0
        }
      } finally {
        isStatsLoading.value = false
      }
    }

         // 날짜 포맷팅
     const formatDate = (dateString) => {
       if (!dateString) return '날짜 없음'
       
       const date = new Date(dateString)
       const now = new Date()
       const diffTime = Math.abs(now - date)
       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
       const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))
       const diffMinutes = Math.ceil(diffTime / (1000 * 60))

       if (diffMinutes < 60) {
         return `${diffMinutes}분 전`
       } else if (diffHours < 24) {
         return `${diffHours}시간 전`
       } else if (diffDays < 7) {
         return `${diffDays}일 전`
       } else {
         return date.toLocaleDateString('ko-KR', { 
           month: 'short', 
           day: 'numeric' 
         })
       }
     }

           // 조회수 포맷팅
      const formatViews = (views) => {
        if (!views || views === 0) return '0'
        
        if (views < 1000) {
          return `${views}`
        } else if (views < 10000) {
          return `${(views / 1000).toFixed(1)}K`
        } else if (views < 1000000) {
          return `${(views / 1000).toFixed(0)}K`
        } else {
          return `${(views / 1000000).toFixed(1)}M`
        }
      }

    // 프로젝트 타입에 따른 색상 반환
    const getProjectColor = (type) => {
      const colorMap = {
        'portfolio': 'primary',
        'business': 'secondary',
        'blog': 'accent',
        'ecommerce': 'positive',
        'landing': 'warning',
        'personal': 'info'
      }
      return colorMap[type] || 'primary'
    }

    // 프로젝트 상태에 따른 배지 텍스트
    const getStatusText = (status) => {
      const statusMap = {
        'active': '활성',
        'draft': '초안',
        'published': '게시됨',
        'archived': '보관됨'
      }
      return statusMap[status] || '활성'
    }

    // 프로젝트 상태에 따른 배지 색상
    const getStatusColor = (status) => {
      const colorMap = {
        'active': 'positive',
        'draft': 'warning',
        'published': 'primary',
        'archived': 'grey'
      }
      return colorMap[status] || 'positive'
    }

    // 프로젝트 편집
    const editProject = (projectId) => {
      console.log('편집하기 클릭됨, 프로젝트 ID:', projectId)
      console.log('이동할 경로:', `/editor/${projectId}`)
      router.push(`/editor/${projectId}`)
    }

    // 프로젝트 보기
    const viewProject = (projectId) => {
      router.push(`/view/${projectId}`)
    }

    // 프로젝트 삭제
    const deleteProject = async (projectId) => {
      console.log('삭제 시도:', projectId)
      
      if (!projectId) {
        console.error('프로젝트 ID가 없습니다.')
        $q.notify({
          type: 'negative',
          message: '프로젝트 ID가 유효하지 않습니다.',
          position: 'top'
        })
        return
      }
      
      try {
        const confirmed = confirm('정말로 이 프로젝트를 삭제하시겠습니까?\n\n삭제된 프로젝트는 복구할 수 없습니다.')
        
        if (!confirmed) {
          console.log('사용자가 삭제를 취소했습니다.')
          return
        }

        console.log('삭제 확인됨, 프로젝트 삭제 시작...')

        if ($q.loading) {
          $q.loading.show({
            message: '프로젝트를 삭제하는 중...'
          })
        }

        const projectStore = useProjectStore()
        console.log('프로젝트 스토어 생성됨')
        
        let result = await projectStore.deleteProject(projectId)
        console.log('스토어 삭제 결과:', result)
        
        if (!result) {
          console.log('스토어 삭제 실패, API 직접 호출 시도...')
          try {
            await projectApi.deleteProject(projectId)
            result = true
            console.log('API 직접 호출 성공')
          } catch (apiError) {
            console.error('API 직접 호출도 실패:', apiError)
            throw apiError
          }
        }
        
                 if (result) {
           console.log('삭제 성공, 프로젝트 목록 새로고침 시작...')
           
           // 프로젝트 목록과 통계를 동시에 새로고침
           await Promise.all([
             fetchRecentProjects(),
             fetchProjectStats()
           ])
           
           $q.notify({
             type: 'positive',
             message: '프로젝트가 성공적으로 삭제되었습니다.',
             position: 'top',
             timeout: 3000
           })
         } else {
           throw new Error('프로젝트 삭제에 실패했습니다.')
         }
        
      } catch (err) {
        console.error('프로젝트 삭제 실패:', err)
        console.error('에러 상세 정보:', {
          message: err.message,
          response: err.response?.data,
          status: err.response?.status
        })
        
        let errorMessage = '프로젝트 삭제에 실패했습니다.'
        
        if (err.response?.data?.message) {
          errorMessage = err.response.data.message
        } else if (err.message) {
          errorMessage = err.message
        }
        
        $q.notify({
          type: 'negative',
          message: errorMessage,
          position: 'top',
          timeout: 5000
        })
      } finally {
        if ($q.loading) {
          $q.loading.hide()
        }
      }
    }

    // 컴포넌트 마운트 시 데이터 로드 (로그인 여부와 관계없이)
    onMounted(async () => {
      console.log('IndexPage onMounted 시작')
      console.log('초기 auth 상태:', auth)
      
      // auth 객체가 준비될 때까지 대기
      let retryCount = 0
      const maxRetries = 10
      
      while (!checkAuthReady() && retryCount < maxRetries) {
        console.log(`auth 객체 준비 대기 중... (${retryCount + 1}/${maxRetries})`)
        await new Promise(resolve => setTimeout(resolve, 100))
        retryCount++
      }
      
      if (!checkAuthReady()) {
        console.warn('auth 객체가 준비되지 않았습니다. 기본 상태로 진행합니다.')
      } else {
        console.log('auth 객체 준비 완료:', auth)
      }
      
      try {
        // 인증 상태 복원 시도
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
      
      // 통계는 항상 로드 (전체 유저 기준)
      try {
        await fetchProjectStats()
      } catch (error) {
        console.error('통계 로드 중 오류:', error)
      }
      
      // 최근 프로젝트는 로그인한 사용자만 로드
      if (auth?.isAuthenticated) {
        console.log('로그인된 사용자, 최근 프로젝트 로드')
        try {
          await fetchRecentProjects()
        } catch (error) {
          console.error('최근 프로젝트 로드 중 오류:', error)
        }
      } else {
        console.log('로그인되지 않은 사용자, 최근 프로젝트 로드 안함')
      }
    })

    const createNewProject = () => {
      if (!auth?.isAuthenticated) {
        router.push('/signin')
        return
      }
      router.push('/create')
    }

    const createNewSite = () => {
      if (!auth?.isAuthenticated) {
        router.push('/signin')
        return
      }
      router.push('/create')
    }

    const selectTemplate = () => {
      if (!auth?.isAuthenticated) {
        router.push('/signin')
        return
      }
      router.push('/templates')
    }

    const fileInputRef = ref(null)
    const isUploading = ref(false)
    const uploadProgress = ref(0)
    const uploadError = ref('')
    const uploadedFiles = ref([])

    const formatBytes = (bytes) => {
      if (!bytes && bytes !== 0) return ''
      const sizes = ['B','KB','MB','GB']
      const i = Math.floor(Math.log(bytes) / Math.log(1024))
      return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
    }

    const uploadFile = () => {
      if (!auth?.isAuthenticated) {
        router.push('/signin')
        return
      }
      fileInputRef.value?.click()
    }

    const onFileChange = async (e) => {
      try {
        const file = e.target.files && e.target.files[0]
        if (!file) return
        uploadError.value = ''
        isUploading.value = true
        uploadProgress.value = 0
        const form = new FormData()
        form.append('file', file)
        const res = await api.post('/files/upload', form, {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (progressEvent) => {
            if (!progressEvent.total) return
            uploadProgress.value = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          }
        })
        console.log('업로드 성공:', res.data)
        const saved = res.data?.file
        const key = `${Date.now()}-${file.name}`
        uploadedFiles.value.unshift({
          key,
          id: saved?.id ?? null,
          name: saved?.originalName || file.name,
          sizeLabel: formatBytes(saved?.fileSize || file.size),
          icon: (/\.(png|jpg|jpeg|gif|webp)$/i.test(file.name) ? 'image' : 'insert_drive_file')
        })
      } catch (err) {
        console.error('업로드 실패:', err)
        uploadError.value = '업로드 실패: ' + (err?.response?.data?.error || '서버 에러')
      } finally {
        isUploading.value = false
        if (e && e.target) e.target.value = ''
      }
    }

    const downloadFile = async (f) => {
      try {
        if (!f.id) {
          $q.notify({
            type: 'warning',
            message: '파일 ID가 없습니다.'
          })
          return
        }
        const response = await api.get(`/files/${f.id}/download`, {
          responseType: 'blob'
        })
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', f.name)
        document.body.appendChild(link)
        link.click()
        link.remove()
        window.URL.revokeObjectURL(url)
      } catch (err) {
        console.error('다운로드 실패:', err)
        $q.notify({
          type: 'negative',
          message: '다운로드에 실패했습니다.'
        })
      }
    }

    const goToProjects = () => {
      router.push('/projects')
    }

    const goToProject = (projectId) => {
      router.push(`/projects/${projectId}`)
    }

    const goToLogin = () => {
      router.push('/signin')
    }

    const goToSignup = () => {
      router.push('/signup')
    }

    const goToTemplates = () => {
      router.push('/templates')
    }

    // 템플릿 미리보기
    const previewTemplate = (templateType) => {
      // 템플릿 타입에 따라 해당하는 카테고리 필터와 함께 템플릿 페이지로 이동
      const templateMap = {
        'portfolio': 'portfolio',
        'business': 'business', 
        'blog': 'blog'
      }
      
      const category = templateMap[templateType]
      if (category) {
        // 쿼리 파라미터로 카테고리 전달
        router.push({
          path: '/templates',
          query: { category: category }
        })
      } else {
        // 기본 템플릿 페이지로 이동
        router.push('/templates')
      }
    }

    return {
      auth,
      stats,
      recentProjects,
      isLoading,
      isStatsLoading,
      isAuthReady,
      error,
      editProject,
      viewProject,
      deleteProject,
      getStatusText,
      getStatusColor,
      formatViews,
      createNewProject,
      createNewSite,
      selectTemplate,
      fileInputRef,
      isUploading,
      uploadProgress,
      uploadError,
      uploadedFiles,
      formatBytes,
      uploadFile,
      onFileChange,
      downloadFile,
      goToProjects,
      goToProject,
      goToLogin,
      goToSignup,
      goToTemplates,
      previewTemplate
    }
  }
})
</script>

<style lang="scss" scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animated-fadein {
  animation: fadeIn 1s cubic-bezier(0.4, 0.2, 0.2, 1) both;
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

.dashboard-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
  justify-content: center;
}

.header-content {
  display: flex;
  height:620px;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, rgb(119, 172, 241 ,0.8) 0%, transparent 100%);
  backdrop-filter: blur(20px);
  border-radius: 10px;
  padding: 30px;
  text-align: center;
  gap:25px;
}

.else-wel-section{
  display: flex;
  flex-direction: column;
  gap:20px;
  margin-bottom: 10px;
}

.welcome-title {
  color: rgba(60, 60, 60, 0.9);
  font-size: 50px;
  font-weight: 700;
  margin: 180px 0 0 0;
}

.welcome-subtitle {
  color: rgba(100, 100, 100, 0.8);
  font-size: 30px;
  margin: 0;
}

.create-btn {
  background: rgb(4, 0, 154, 0.6);
  border: none;
  color: white;
  border-radius: 10px;
  font-weight: 600;
  padding: 12px 24px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  .hover-icon {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%) translateX(30px);
    opacity: 0;
    transition: all 0.3s ease;
    font-size: 20px;
  }

  &:hover {
    background: rgb(4, 0, 154, 0.8);
    box-shadow: 0 4px 15px rgba(4, 0, 154, 0.2);
    padding-right: 50px;

    .hover-icon {
      transform: translateY(-50%) translateX(0);
      opacity: 1;
    }
  }
}

.new-create-project-btn{
  color: #fff;
  background: rgb(4, 0, 154, 0.6);
}

.stats-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-bottom: 60px;
}

.stats-header {
  //grid-column: 1 / -1;
  display: flex;
  //justify-content: space-between;
  align-items: center;
  margin-left:20px;
  margin-bottom: 20px;
}

.stats-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #666;
}

.stats-header .q-btn {
  color: var(--q-primary);
  transition: transform 0.3s ease;
}

.stats-header .q-btn:hover {
  transform: rotate(180deg);
}

.stat-cards{
  gap:150px;
  display: grid;
  grid-template-columns: repeat(3,1fr);
}

.stat-card {
  border-radius: 0;
  box-shadow: none;
  background: rgba(255, 255, 255, 0.95);
  transition: all 0.3s ease;
}

.aiUsage{
  border-right: none;
}

.stat-content {
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 5px;
}

.stat-icon {
  margin-left:10px;
  justify-items: center;
  margin-right: 16px;

  .q-icon {
    font-size: 50px;
    color: #667eea;
  }
}

.stat-info {
  flex: 1;
  justify-items: center;
}

.stat-number {
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  line-height: 1;
}

.stat-label {
  font-size: 14px;
  color: #7f8c8d;
  margin-bottom: 15px;
}

.main-content {
  margin-bottom: 30px;
}

.content-card {
  border-radius: 16px;
  border: none;
  backdrop-filter: blur(20px);
  background: transparent;
  margin-bottom: 20px;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
}

.title-icon {
  color: #667eea;
  margin-right:0px;
}

.project-create-btn{
  border-radius: 10px;
  background: rgb(4, 0, 154, 0.6);
  border: none;
  color: white;
  box-shadow: none;
}

.projects-list {
  padding: 0;
}

.project-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  transition: background-color 0.2s ease;
}

.project-item:last-child {
  border-bottom: none;
}

.project-info {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex: 1;
}

.project-avatar {
  flex-shrink: 0;
}

.project-details {
  flex: 1;
  min-width: 0;
}

.project-name {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.project-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.project-type {
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  color: #1976d2;
  padding: 4px 10px;
  border-radius: 16px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: 1px solid #bbdefb;
}

.project-date {
  color: #7f8c8d;
  font-size: 12px;
}


.project-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.project-actions .q-btn {
  transition: all 0.2s ease;
}

.project-actions .q-btn:hover {
  transform: scale(1.1);
}

/* 로딩 및 에러 상태 스타일 */
.text-center {
  text-align: center;
}

.q-my-md {
  margin: 16px 0;
}

.text-negative {
  color: #f44336;
}

/* 프로젝트가 없을 때의 스타일 */
.project-empty-state {
  padding: 60px 20px;
  text-align: center;
  color: #7f8c8d;
}

.project-empty-state .q-icon {
  font-size: 64px;
  margin-bottom: 20px;
  opacity: 0.3;
  color: #bdc3c7;
}

.project-empty-state h3 {
  font-size: 20px;
  font-weight: 600;
  color: #a0a0a0;
  margin: 0 0 12px 0;
}

.project-empty-state p {
  font-size: 14px;
  color: #7f8c8d;
  margin: 0 0 24px 0;
  line-height: 1.5;
}

/* 프로젝트 카드 헤더 개선 */
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 16px;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
}

.card-title span{
  margin-top: 8.5px;
  font-size: 22px;
}

.title-icon {
  color: #3498db;
  font-weight: 600;
}

/* 프로젝트 아이템 개선된 호버 효과 */
.project-item {
  border-radius: 12px;
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

.project-item:hover {
  background-color: #cfcfcf;
  border-color: #e3f2fd;
}

/* 프로젝트 아바타 개선 */
.project-avatar .q-avatar {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

/* 프로젝트 메타 정보 개선 */
.project-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

/* 프로젝트 타입 배지 개선 */
.project-type {
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  color: #1976d2;
  padding: 4px 10px;
  border-radius: 16px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: 1px solid #bbdefb;
  box-shadow: 0 1px 3px rgba(25, 118, 210, 0.2);
}

/* 프로젝트 날짜 스타일 */
.project-date {
  color: #7f8c8d;
  font-size: 12px;
  font-weight: 500;
}

/* 프로젝트 상태 섹션 */
.project-status {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

/* 프로젝트 상태 배지 스타일 */
.project-status .q-badge {
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

 /* 프로젝트 조회수 스타일 */
 .project-views {
   color: #7f8c8d;
   font-size: 12px;
   display: inline-flex;
   align-items: center;
   gap: 4px;
   background: #f1f2f6;
   padding: 4px 8px;
   border-radius: 12px;
   font-weight: 500;
   transition: all 0.3s ease;
 }

 .project-views:hover {
   background: #e3f2fd;
   color: #1976d2;
   transform: scale(1.05);
 }

/* 프로젝트 설명 텍스트 개선 */
.project-description {
  color: #5a6c7d;
  font-size: 13px;
  line-height: 1.5;
  margin-top: 8px;
  padding: 8px 12px;
  background: #f8f9fa;
  border-radius: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 프로젝트 액션 버튼 개선 */
.project-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
  opacity: 0.7;
  transition: opacity 0.2s ease;
  position: absolute;
  right:10px;
  top:10px;
}

.project-item:hover .project-actions {
  opacity: 1;
}

.project-actions .q-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.project-actions .q-btn--flat {
  background: #f8f9fa;
  color: #5a6c7d;
  border: 1px solid #e9ecef;
}

.project-actions .q-btn--flat:hover {
  background: #e3f2fd;
  color: #1976d2;
  border-color: #bbdefb;
  transform: scale(1.1);
}

.project-actions .q-btn--flat.q-btn--color-negative:hover {
  background: #ffebee;
  color: #d32f2f;
  border-color: #ffcdd2;
}

.qick-action-section{
  margin-top:-20px;
}

/* 삭제 버튼 특별 스타일 */
.delete-btn {
  transition: all 0.3s ease !important;
}

.delete-btn:hover {
  background: #ffebee !important;
  color: #d32f2f !important;
  transform: scale(1.1) !important;
  box-shadow: 0 2px 8px rgba(211, 47, 47, 0.3) !important;
}

.delete-btn:active {
  transform: scale(0.95) !important;
}

.chart-container {
  padding: 40px;
  text-align: center;
}

.chart-placeholder {
  color: #7f8c8d;

  p {
    margin-top: 16px;
    font-size: 16px;
  }
}

.quick-actions {
  padding: 0px 24px 20px 24px;
  gap:10px;
  display: grid;
  grid-template-columns: repeat(2,1fr);
}

.action-btn {
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  padding: 10px 10px;
  box-shadow: none;
}

.new-project-btn{
  background-color: rgb(4, 0, 154,0.3);
}

.temp-select-btn{
  background-color: rgb(62, 219, 240,0.3);
}

.file-up-btn{
  background-color: transparent;
  color:rgb(119, 172, 241);
  border: 1px solid rgb(119, 172, 241);
}

.custom-icons{
  vertical-align: middle;
  line-height: 1;         
}

.activity-list {
  padding: 0;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);

  &:last-child {
    border-bottom: none;
  }
}

.activity-content {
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

.tip-card {
  height: 225px;
  background: linear-gradient(135deg, rgb(166, 203, 250) 0%, rgb(143, 141, 227) 100% );
  color: white;
}

.tip-content {
  border-top:1px solid rgb(119, 172, 241,0.5);
  margin: 0 auto;
  padding: 16px 25px 10px 25px;
}

.tip-text {
  font-size: 14px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
}

/* 더 많은 프로젝트 보기 링크 스타일 */
.view-more-projects {
  text-align: center;
  margin: 10px 0 20px 0;
}

.view-more-btn {
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #1976d2;
  //border: 1px solid #bbdefb;
  border-radius: 12px;
  padding: 10px 20px;
  transition: all 0.3s ease;

  &:hover {
    background: #1976d2;
    color: #fff;
    box-shadow: 0 4px 15px rgba(25, 118, 210, 0.2);
  }
}

// 반응형 디자인
@media (max-width: 1456px) {

}
@media (max-width: 768px) {
  .dashboard-page {
    padding: 15px;
  }

  .header-content {
    padding: 30px;
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }

  .welcome-title {
    font-size: 24px;
  }
    
  .stats-section {
    display: flex;
    gap: 20px;
    margin-bottom: 30px;
  }

  .stat-cards{
    gap:30px;
    display: grid;
  }

  .stat-icon {
    .q-icon {
      font-size: 50px;
      color: #667eea;
    }
  }

  .stat-content {
    padding: 16px;
  }

  .stat-label{
    font-size: 13px;
  }

  .stat-number {
    font-size: 20px;
  }
}

@media(max-width: 480px){
  .stats-section {
    display: flex;
    flex-direction: column;
    gap: 60px; /* 카드 사이 간격 */
  }

  .stat-cards{
    gap:0px;
    display: grid;
    //grid-template-columns: repeat(2,1fr);
  }

  .stat-card {
    margin-top: 0px;
  }
  .header-content{
    display: flex;
    gap:20px;
    height:300px;
  }

  .welcome-title{
    font-size: 20px;
    margin:10px 0 -10px 0;
  }
  .welcome-section p{
    font-size: 16px;
  }

  // .content-card{
  //   //margin-top:0px;
  // }
  .stat-icon {
    .q-icon {
      font-size: 30px;
      color: #667eea;
    }
  }

  .stat-label{
    margin-top: 5px;
    font-size: 10px;
  }

  .stat-number{
    font-size: 18px;
  }
}

.body--dark{
  .dashboard-page .stat-card {
    background: transparent !important;
  }
  .stat-number, .stat-label{
    color:white;
  }
  .card-title{
    color: white;
  }

  .project-name{
    color:#d1d1d1;
  }
  .project-type{
    background: rgb(119, 172, 241);
    color:#f9f9f9;
  }
  .activity-text{
    color:#d1d1d1;
  }
  
  .tip-card {
    background: linear-gradient(135deg, rgb(166, 203, 250) 0%, rgb(143, 141, 227) 100%) !important;
    color: white;
  }

  .project-item:hover {
    background-color:rgb(60, 60, 60);
    border-color: #6c6c6c;
  }

  .project-description{
    background: #555;
    color: #cfcfcf;
  }

  .view-more-btn{
    color:white;
    &:hover {
      background: #1976d2;
      color: #fff;
      border:1px solid #1976d2;
    }
  }

  .welcome-title{
    color: rgb(220,220,220);
  }

  .welcome-subtitle{
    color: rgb(255,255,255,0.6);
  }

  .create-btn{
    background: rgb(88, 85, 181);
  }

  .project-create-btn{
    background: rgb(88, 85, 181);
  }
}

/* 최근 프로젝트 섹션 스타일 */
.recent-projects-section {
  margin-bottom: 30px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  //margin-bottom: 24px;
  padding: 0 4px;
}

.section-header h3 {
  font-size: 22px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-header h3::before {
  content: '';
  width: 4px;
  height: 24px;
  background: rgb(4, 0, 154,0.5);
  border-radius: 2px;
}

.section-header .q-btn {
  border-radius: 20px;
  font-weight: 600;
  padding: 8px 20px;
  transition: all 0.3s ease;
  //box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
}

.section-header .q-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
}

.temp-title{
  position: absolute;
  left: 0;
}

/* 프로젝트 그리드 */
.projects-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;
}

/* 프로젝트 아이템 카드 */
.project-item {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.project-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.project-item:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  border-color: rgba(102, 126, 234, 0.2);
}

.project-item:hover::before {
  transform: scaleX(1);
}

/* 프로젝트 정보 레이아웃 */
.project-info {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

/* 프로젝트 아바타 */
.project-avatar .q-avatar {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  border: 3px solid rgba(255, 255, 255, 0.8);
}


/* 프로젝트 상세 정보 */
.project-details {
  flex: 1;
  min-width: 0;
}

.project-name {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 20px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 12px;
  line-height: 1.3;
}

.project-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.project-date {
  color: #7f8c8d;
  font-size: 13px;
  font-weight: 500;
  background: #f8f9fa;
  padding: 6px 12px;
  border-radius: 20px;
  border: 1px solid #e9ecef;
}

.project-status {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.project-status .q-badge {
  font-size: 11px;
  padding: 6px 12px;
  border-radius: 20px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.project-views {
  color: #7f8c8d;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #f1f2f6 0%, #e9ecef 100%);
  padding: 6px 12px;
  border-radius: 20px;
  font-weight: 500;
  border: 1px solid #dee2e6;
}

/* 프로젝트 설명 */
.project-description {
  width:100%;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #5a6c7d;
  font-size: 14px;
  line-height: 1.6;
  background: linear-gradient(135deg, #f8f9fa 0%, #f1f3f4 100%);
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #e9ecef;
  position: relative;
}

/* 프로젝트 액션 버튼 */
.project-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.project-item:hover .project-actions {
  opacity: 1;
}

.project-actions .q-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.project-actions .q-btn--flat {
  background: linear-gradient(135deg, #f8f9fa 0%, #f1f3f4 100%);
  color: #5a6c7d;
  border: 1px solid #e9ecef;
}

.project-actions .q-btn--flat:hover {
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  color: #1976d2;
  border-color: #bbdefb;
  transform: scale(1.1);
  box-shadow: 0 4px 16px rgba(25, 118, 210, 0.2);
}

.project-actions .q-btn--flat.q-btn--color-negative:hover {
  background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
  color: #d32f2f;
  border-color: #ffcdd2;
  box-shadow: 0 4px 16px rgba(211, 47, 47, 0.2);
}

/* 삭제 버튼 특별 스타일 */
.delete-btn {
  transition: all 0.3s ease !important;
}

.delete-btn:hover {
  background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%) !important;
  color: #d32f2f !important;
  transform: scale(1.1) !important;
  box-shadow: 0 4px 16px rgba(211, 47, 47, 0.3) !important;
}

.delete-btn:active {
  transform: scale(0.95) !important;
}

/* 빈 상태 스타일 */
.no-projects {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #f1f3f4 100%);
  border-radius: 16px;
  border: 2px dashed #dee2e6;
}

.no-projects .q-icon {
  margin-bottom: 20px;
  opacity: 0.6;
  color: #adb5bd;
}

.no-projects p {
  font-size: 20px;
  margin-bottom: 24px;
  color: #6c757d;
  font-weight: 600;
}

.no-projects .q-btn {
  margin-top: 20px;
  border-radius: 25px;
  padding: 12px 32px;
  font-weight: 600;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);
  transition: all 0.3s ease;
}

.no-projects .q-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(102, 126, 234, 0.3);
}

/* 로딩 상태 */
.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: #6c757d;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #f1f3f4 100%);
  border-radius: 16px;
}

.loading-state .q-spinner {
  color: #667eea;
}

.loading-state span {
  font-size: 16px;
  font-weight: 500;
  color: #6c757d;
}

.temp-content{
  margin-top: 30px;
}
/* 다크모드 지원 */
.body--dark {
  .template-info{
    h4{
      color:#cfcfcf;
    }
    p{
      color:#b9b9b9;
    }
  }
  .template-card{
    background: rgb(255,255,255,0.2);
  }
  .temp-content{
    background: transparent !important;
  }
  .project-date,
  .project-views{
    color: #cfcfcf;
    border: none;
    background: rgb(255,255,255,0.2);
  }
  .cta-secondary-btn{
    background: #cfcfcf;
  }
    .cta-primary-btn:hover,
    .cta-secondary-btn:hover {
      box-shadow: none;
    }

  .recent-projects-section {
    .section-header h3 {
      color: #ecf0f1;
    }
    
    .project-item {
      background: rgba(45, 45, 45, 0.95);
      border-color: rgba(255, 255, 255, 0.1);
    }
    
    .project-name {
      color: #ecf0f1;
    }
    
    .project-description {
      background: rgb(119, 172, 241,0.2);
      color: #efefef;
      border-color: rgba(119, 172, 241,0.2);
    }
    
    .no-projects {
      background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
      border-color: rgba(255, 255, 255, 0.2);
    }
    
    .loading-state {
      background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
    }
  }
    .section-header h3 {
      font-size: 22px;
      font-weight: 700;
      color: #cfcfcf;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 12px;
    }

  .section-header h3::before{
    content: '';
    width: 4px;
    height: 24px;
    background: rgb(119, 172, 241, 0.8);
    border-radius: 2px;
  }
}

 .login-btn {
   background: rgb(4, 0, 154, 0.6);
   border: none;
   color: white;
   border-radius: 10px;
   font-weight: 600;
   padding: 12px 24px;
   transition: all 0.3s ease;
   margin-right: 10px;
 }

 .signup-btn {
   background: transparent;
   border: 2px solid rgb(4, 0, 154, 0.6);
   color: rgb(4, 0, 154, 0.8);
   border-radius: 10px;
   font-weight: 600;
   padding: 12px 24px;
   transition: all 0.3s ease;
 }

 .login-btn:hover {
   background: rgb(4, 0, 154, 0.8);
   transform: translateY(-2px);
 }

 .signup-btn:hover {
   background: rgb(4, 0, 154, 0.1);
   transform: translateY(-2px);
 }

 .feature-card {
   border-radius: 16px;
   border: none;
   box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
   backdrop-filter: blur(20px);
   background: rgba(255, 255, 255, 0.95);
   margin-bottom: 20px;
   transition: all 0.3s ease;
 }

 .feature-card:hover {
   transform: translateY(-4px);
   box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
 }

 .feature-content {
   padding: 11px;
   text-align: left;
 }

 .feature-icon {
   margin-bottom: 16px;
 }

 .feature-icon .q-icon {
   font-size: 48px;
   color: #667eea;
 }

 .feature-info {
   text-align: center;
 }

 .feature-content h4{
   font-size: 18px;
   font-weight: 700;
   color: #2c3e50;
   margin-top:10px;
   margin-bottom: 10px;
 }

 .feature-content p{
   font-size: 13px;
   color: #7f8c8d;
   line-height: 1.6;
 }

 .features-grid {
   display: grid;
   gap: 24px;
   grid-template-columns: repeat(2,1fr);
 }

 .feature-item {
   display: flex;
   align-items: flex-start;
   gap: 20px;
   padding: 24px;
   background: rgba(255, 255, 255, 0.95);
   border-radius: 16px;
   border: 1px solid rgba(0, 0, 0, 0.05);
   box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
   transition: all 0.3s ease;
 }

 .feature-item:hover {
   transform: translateY(-4px);
   box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
 }

 .feature-icon-large {
   flex-shrink: 0;
 }


 .login-action-btn {
   background-color: rgb(4, 0, 154, 0.6);
   color: white;
 }

 .signup-action-btn {
   background-color: rgb(119, 172, 241);
   color: #fff;
 }

 .login-action-btn:hover {
   background-color: rgb(4, 0, 154, 0.8);
   transform: translateY(-2px);
 }

   .signup-action-btn:hover {
    background-color: rgb(119, 172, 241, 0.8);
    transform: translateY(-2px);
  }

  /* 서비스 소개 섹션 스타일 */
  .service-intro {
    padding: 10px 0 40px 0;
    display: flex;
    flex-direction: row;
  }

  .feature-item {
    display: flex;
    align-items: flex-start;
    gap: 24px;
    padding: 10px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 249, 250, 0.95) 100%);
    border-radius: 20px;
    border: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
    transition: all 0.4s ease;
    position: relative;
    overflow: hidden;
  }

  .feature-item::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #77ACF1 0%, #04009A 100%);
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }

  .feature-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.15);
    border-color: rgba(102, 126, 234, 0.2);
  }

  .feature-item:hover::before {
    transform: scaleX(1);
  }

  .feature-icon-large {
    flex-shrink: 0;
    width: 70px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 20px;
    border: 2px solid rgba(102, 126, 234, 0.1);
    transition: all 0.3s ease;
  }

  .feature-item:hover .feature-icon-large {
    background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
    border-color: rgba(102, 126, 234, 0.3);
    transform: scale(1.05);
  }

  .cta-section {
    text-align: center;
    padding: 50px;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
    border-radius: 24px;
    border: 2px dashed rgba(102, 126, 234, 0.2);
  }

  .cta-section h3 {
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 12px 0;
  }

  .cta-section p {
    font-size: 18px;
    color: #7f8c8d;
    margin: 0 0 32px 0;
  }

  .cta-buttons {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .cta-primary-btn {
    border-radius: 12px;
    background: rgb(4, 0, 154, 0.6);
    color:#fff;
    padding: 10px 20px;
    font-weight: 600;
    font-size: 15px;
    box-shadow: none;
    transition: all 0.3s ease;
  }

  .cta-primary-btn:hover {
    transform: translateY(-1px);
    box-shadow: 1px 5px 8px rgba(139, 139, 139, 0.4);
  }

  .cta-secondary-btn {
    color: rgb(4, 0, 154, 0.6);
    border: 1px solid rgb(4, 0, 154, 0.6);
    background: rgb(255,255,255,0.5);
    border-radius: 12px;
    padding: 10px 20px;
    font-weight: 600;
    font-size: 15px;
    border-width: 2px;
    transition: all 0.3s ease;
  }

  .cta-secondary-btn:hover {
    transform: translateY(-1px);
    box-shadow: 1px 5px 8px rgba(139, 139, 139, 0.4);
  }

  /* 다크모드 지원 */
  .body--dark {
    .qick-action-section{
      background: transparent !important;
    }
    .service-intro {
      .intro-header h2 {
        background: linear-gradient(135deg, #77ACF1 0%, #a78bfa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .intro-header p {
        color: #bdc3c7;
      }

      .feature-item {
        background: linear-gradient(135deg, rgba(45, 45, 45, 0.95) 0%, rgba(60, 60, 60, 0.95) 100%);
        border-color: rgba(255, 255, 255, 0.1);
      }

      .feature-content h4 {
        color: #ecf0f1;
      }

      .feature-content p {
        color: #bdc3c7;
      }

      .feature-icon-large {
        background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
        border-color: rgba(119, 172, 241, 0.2);
      }

      .cta-section {
        background: linear-gradient(135deg, rgba(119, 172, 241, 0.1) 0%, rgba(167, 139, 250, 0.1) 100%);
        border-color: rgba(119, 172, 241, 0.3);
      }

      .cta-section h3 {
        color: #ecf0f1;
      }

      .cta-section p {
        color: #bdc3c7;
      }
    }
  }

  /* 반응형 디자인 */
  @media (max-width: 768px) {
    .intro-header h2 {
      font-size: 24px;
    }

    .intro-header p {
      font-size: 16px;
    }

    .feature-item {
      padding: 20px;
      flex-direction: column;
      text-align: center;
    }

    .feature-icon-large {
      width: 60px;
      height: 60px;
    }

    .feature-content h4 {
      font-size: 20px;
    }

    .feature-content p {
      font-size: 14px;
    }

    .cta-section {
      padding: 30px 20px;
    }

    .cta-section h3 {
      font-size: 24px;
    }

    .cta-buttons {
      flex-direction: column;
      align-items: center;
    }

    .cta-primary-btn,
    .cta-secondary-btn {
      width: 100%;
      max-width: 300px;
    }
  }

  /* 템플릿 섹션 스타일 */
  .templates-section {
    padding: 20px;
  }

  .templates-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 30px;
  }

  .template-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    cursor: pointer;
    text-align: center;
  }

  .template-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    border-color: rgba(102, 126, 234, 0.2);
  }

  .template-preview {
    width: 80px;
    height: 80px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
    transition: transform 0.3s ease;
  }

  .template-card:hover .template-preview {
    transform: scale(1.1);
  }

  .portfolio-preview {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .business-preview {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }

  .blog-preview {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }

  .template-info h4 {
    font-size: 16px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 8px 0;
  }

  .template-info p {
    font-size: 12px;
    color: #7f8c8d;
    margin: 0;
    line-height: 1.4;
  }

  .templates-more {
    text-align: center;
  }

  .more-templates-btn {
    border-radius: 25px;
    padding: 12px 24px;
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .more-templates-btn:hover {
    transform: translateY(-1px);
  }

  /* 반응형 디자인 */
  @media (max-width: 768px) {
    .templates-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    
    .template-card {
      padding: 16px;
    }
    
    .template-preview {
      width: 60px;
      height: 60px;
    }
  }

  @media (max-width: 480px) {
    .cta-button {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
    
    .cta-primary-btn {
      font-size: 10px;
      padding: 7px;
    }
    
    .cta-secondary-btn {
      font-size: 10px;
      width: 150px;
      padding: 5px;
    }
    
    .project-description{
      max-width:220px;
      overflow: hidden;
      text-overflow: ellipsis;
      font-size: 12px;
    }
    .project-name{
      font-size: 18px;
      max-width:150px;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tip-text{
      font-size: 12px;
    }
  }
</style>
