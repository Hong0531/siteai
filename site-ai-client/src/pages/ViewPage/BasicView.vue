<template>
  <q-page class="preview-page">
    <!-- 미리보기 헤더 -->
    <div class="preview-header">
      <div class="header-content">
        <div class="header-info">
          <h1 class="page-title">사이트 미리보기</h1>
          <p class="page-subtitle">생성된 웹사이트를 확인하고 편집해보세요</p>
        </div>
        <div class="header-actions">
          <q-btn
            class="edit-act-btns"
            icon="edit"
            label="편집"
            @click="editSite"
          />
        </div>
      </div>
    </div>

    <!-- 미리보기 컨트롤 -->
    <div class="preview-controls">
      <div class="device-selector">
        <q-btn
          :class="{ 'active': currentDevice === 'desktop' }"
          icon="desktop_windows"
          label="데스크톱"
          @click="setDevice('desktop')"
        />
        <q-btn
          :class="{ 'active': currentDevice === 'tablet' }"
          icon="tablet"
          label="태블릿"
          @click="setDevice('tablet')"
        />
        <q-btn
          :class="{ 'active': currentDevice === 'mobile' }"
          icon="smartphone"
          label="모바일"
          @click="setDevice('mobile')"
        />
      </div>

      <div class="zoom-controls">
        <q-btn icon="zoom_out" @click="decreaseZoom" />
        <span class="zoom-level">{{ zoomLevel }}%</span>
        <q-btn icon="zoom_in" @click="increaseZoom" />
      </div>
    </div>

    <!-- 사이트 미리보기 -->
    <div class="preview-container">
      <div class="preview-frame" :class="currentDevice" :style="{ transform: `scale(${zoomLevel / 100})`, height: previewFrameHeight }">
        <iframe
          v-if="projectHtml"
          ref="previewIframe"
          class="project-preview-iframe"
          :srcdoc="projectHtml"
          frameborder="1"
          @load="adjustFrameHeight"
        ></iframe>
        
        <!-- 로딩 상태 -->
        <div v-else-if="loading" class="loading-state">
          <q-spinner-dots size="50px" color="primary" />
          <p>프로젝트를 불러오는 중...</p>
        </div>
        
        <!-- 에러 상태 -->
        <div v-else-if="error" class="error-state">
          <q-icon name="error" size="50px" color="negative" />
          <p>프로젝트를 불러올 수 없습니다.</p>
          <q-btn color="primary" label="다시 시도" @click="loadProject" />
        </div>
        
        <!-- 빈 상태 -->
        <div v-else class="empty-state">
          <q-icon name="code" size="50px" color="grey" />
          <p>프로젝트 HTML 코드가 없습니다.</p>
          <q-btn color="primary" label="편집하기" @click="editSite" />
        </div>
              </div>
      </div>

    <!-- 사이트 정보 패널 -->
    <!-- <div class="site-info-panel">
      <q-card class="info-card">
        <q-card-section class="card-header">
          <h3>사이트 정보</h3>
        </q-card-section>

        <q-card-section class="info-content">
          <div class="info-item">
            <label>제목:</label>
            <span>{{ currentProject?.name || 'My Portfolio' }}</span>
          </div>
          <div class="info-item">
            <label>타입:</label>
            <span>{{ currentProject?.type ? getProjectTypeLabel(currentProject.type) : '포트폴리오' }}</span>
          </div>
          <div class="info-item">
            <label>생성일:</label>
            <span>{{ currentProject?.createdAt ? formatDate(currentProject.createdAt) : '2024-01-15' }}</span>
          </div>
          <div class="info-item">
            <label>상태:</label>
            <q-chip 
              :color="currentProject?.status ? getStatusColor(currentProject.status) : 'positive'" 
              text-color="white" 
              :label="currentProject?.status ? getStatusLabel(currentProject.status) : '완료'" 
            />
          </div>
        </q-card-section>

        <q-card-section class="card-actions">
          <q-btn
            class="card-publish-btn"
            icon="publish"
            :label="projectId ? '업데이트' : '게시하기'"
            :loading="isPublishing"
            :disable="isPublishing"
            @click="publishSite"
          />
          <q-btn
            class="card-download-btn"
            icon="download"
            label="다운로드"
            :disable="!projectId"
            @click="downloadSite"
          />
        </q-card-section>
      </q-card>
    </div> -->
  </q-page>
</template>

<script>
import { defineComponent, ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useProjectStore } from 'src/stores/project'
import { useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'

export default defineComponent({
  name: 'BasicView',

  setup() {
    const router = useRouter()
    const route = useRoute()
    const projectStore = useProjectStore()
    const $q = useQuasar()

  const currentDevice = ref('desktop')
  const zoomLevel = ref(100)
  const projectId = computed(() => route.params.id)
  const projectHtml = ref('')
  const { loading, error } = storeToRefs(projectStore)
  const previewIframe = ref(null)
  const previewFrameHeight = ref('800px') // 기본값
    const adjustFrameHeight = () => {
      const iframe = previewIframe.value
      if (iframe && iframe.contentDocument && iframe.contentDocument.body) {
        const contentHeight = iframe.contentDocument.body.scrollHeight
        // preview-frame의 style.height를 직접 변경
        if (iframe.parentElement) {
          iframe.parentElement.style.height = contentHeight + 'px'
        }
        previewFrameHeight.value = contentHeight + 'px'
      }
    }

    onMounted(async () => {
      if (projectId.value) {
        await loadProject()
      }
    })

    const loadProject = async () => {
      try {
        await projectStore.fetchProject(projectId.value)
        // 프로젝트 HTML 코드 로드
        if (projectId.value) {
          const htmlCode = await projectStore.loadCode(projectId.value)
          if (htmlCode && htmlCode.trim()) {
            projectHtml.value = htmlCode
          } else {
            projectHtml.value = ''
          }
        }
      } catch (error) {
        console.error('프로젝트 로드 오류:', error)
        projectHtml.value = ''
        $q.notify({
          type: 'negative',
          message: '프로젝트를 불러올 수 없습니다.',
          position: 'top',
          timeout: 3000
        })
      }
    }

    const setDevice = (device) => {
      currentDevice.value = device
    }

    const increaseZoom = () => {
      if (zoomLevel.value < 200) {
        zoomLevel.value += 25
      }
    }

    const decreaseZoom = () => {
      if (zoomLevel.value > 50) {
        zoomLevel.value -= 25
      }
    }

    const editSite = () => {
      if (projectId.value) {
        router.push(`/editor/${projectId.value}`)
      } else {
        router.push('/projects')
      }
    }

    const downloadSite = () => {
      if (projectId.value) {
        projectStore.downloadSite(projectId.value)
      } else {
        $q.notify({
          type: 'warning',
          message: '프로젝트를 선택해주세요.',
          position: 'top',
          timeout: 3000
        })
      }
    }

    // 현재 프로젝트 정보
    const currentProject = computed(() => projectStore.currentProject)

    // 프로젝트 타입 레이블 변환
    const getProjectTypeLabel = (type) => {
      switch (type) {
        case 'portfolio':
          return '포트폴리오'
        case 'blog':
          return '블로그'
        case 'e-commerce':
          return '온라인 쇼핑몰'
        case 'landing-page':
          return '랜딩 페이지'
        default:
          return type
      }
    }

    // 프로젝트 상태 레이블 변환
    const getStatusLabel = (status) => {
      switch (status) {
        case 'draft':
          return '초안'
        case 'published':
          return '게시'
        case 'archived':
          return '보관'
        default:
          return status
      }
    }

    // 프로젝트 상태 색상 변환
    const getStatusColor = (status) => {
      switch (status) {
        case 'draft':
          return 'warning'
        case 'published':
          return 'positive'
        case 'archived':
          return 'info'
        default:
          return 'positive'
      }
    }

    // 날짜 포맷
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString()
    }

    return {
      currentDevice,
      zoomLevel,
      projectId,
      currentProject,
      projectHtml,
      loading,
      error,
      setDevice,
      increaseZoom,
      decreaseZoom,
      editSite,
      downloadSite,
      getProjectTypeLabel,
      getStatusLabel,
      getStatusColor,
      formatDate,
      previewIframe,
      previewFrameHeight,
      adjustFrameHeight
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

.preview-page {
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
  min-height: 100vh;
  padding: 20px;
  align-items: center;
  justify-content: center;
  margin-bottom:50px;
}

.preview-header {
  margin-bottom: 20px;
}
.site-header-content{
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 20px;
}

.header-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: white;
  border-radius: 12px;
  width: 1200px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-info{
  align-items: center;
  text-align: center;
}

.page-title {
  font-size: 40px;
  margin: 10px;
  font-weight: 700;
  color: #2c3e50;
}

.page-subtitle {
  font-size: 16px;
  color: #7f8c8d;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  gap: 12px;
  margin: 10px 0;
}

.edit-act-btns{
  color:rgb(119, 172, 241);
  border: 2px solid rgb(119, 172, 241,0.5);
  background: transparent;
}

.publish-act-btns{
  background:rgb(119, 172, 241);
  color: white;
}

.preview-controls {
  max-width: 1000px;
  display: flex;
  justify-content: center; /* 내부 아이템 가운데 정렬 */
  align-items: center;     /* 세로 중앙 정렬 */
  gap: 100px;               /* 두 영역 사이 간격 */
  background: white;
  border-radius: 12px;
  padding: 16px 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.device-selector {
  display: flex;
  gap: 8px;

  .q-btn {
    &.active {
      background: #667eea;
      color: white;
    }
  }
}

.zoom-controls {
  display: flex;
  align-items: center;
  gap: 12px;

  .zoom-level {
    font-weight: 600;
    color: #2c3e50;
    min-width: 50px;
    text-align: center;
  }
}


.preview-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin: 0 50px;
  overflow: hidden;
}


.preview-frame {
  position: relative;
  background: #f5f5f5;
  border-radius: 12px;
  overflow: hidden;
  width: 100%;
  max-width: 100%;
  transform-origin: top center;

  &.desktop {
    width: 1200px;
    min-height: 800px;
  }
  &.tablet {
    width: 768px;
    min-height: 1024px;
  }
  &.mobile {
    width: 375px;
    min-height: 667px;
  }
}

.project-preview-iframe{
  position: static;
  width: 100%;
  border: none;
  border-radius: 10px;
  height: 100%;
}

.sample-site {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.site-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 0;
}

.logo h1 {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

.navigation {
  display: flex;
  gap: 24px;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.8;
  }
}

.site-main {
  flex: 1;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 16px 0;
}

.hero-subtitle {
  font-size: 20px;
  margin: 0 0 32px 0;
  opacity: 0.9;
}

.section-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
}

.about-section {
  background: white;

  h2 {
    font-size: 36px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 24px 0;
    text-align: center;
  }

  p {
    font-size: 18px;
    line-height: 1.6;
    color: #7f8c8d;
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
  }
}

.projects-section {
  background: #f8f9fa;

  h2 {
    font-size: 36px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 40px 0;
    text-align: center;
  }
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.project-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    font-size: 24px;
    font-weight: 600;
    color: #2c3e50;
    margin: 20px 0 12px 0;
  }

  p {
    font-size: 16px;
    color: #7f8c8d;
    margin: 0;
  }
}

.project-image {
  margin-bottom: 20px;
}

.contact-section {
  background: white;

  h2 {
    font-size: 36px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 40px 0;
    text-align: center;
  }
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 400px;
  margin: 0 auto;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 12px;

  .q-icon {
    color: #667eea;
  }

  span {
    font-size: 16px;
    color: #2c3e50;
  }
}

.site-footer {
  background: #2c3e50;
  color: white;
  padding: 40px 20px;
  text-align: center;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;

  p {
    margin: 0;
    opacity: 0.8;
  }
}

.site-info-panel {
  position: fixed;
  top: 60px;
  right: 10px;
  width: 300px;
  z-index: 1000;
}

.info-card {
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.card-header {
  background: linear-gradient(135deg, rgb(119, 172, 241) 50%, rgb(192, 254, 252, 0.5) 120%);
  color: white;

  h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }
}

.info-content {
  padding: 20px 20px 5px 20px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }

  label {
    font-weight: 600;
    color: #2c3e50;
  }

  span {
    color: #7f8c8d;
  }
}

.card-actions {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-publish-btn{
  background:rgb(119, 172, 241);
  color: white;
}

  .card-download-btn{
    background:transparent;
    color:rgb(4, 0, 154);
    border: 2px solid rgb(4, 0, 154);
  }

  // 프로젝트 미리보기 상태 스타일
  .project-preview {
    width: 100%;
    height: 100%;
    
    // iframe 내부 스타일 초기화
    * {
      box-sizing: border-box;
    }
  }

  .loading-state,
  .error-state,
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    min-height: 400px;
    text-align: center;
    padding: 2rem;
    
    p {
      margin: 1rem 0;
      color: #666;
      font-size: 1.1rem;
    }
  }

  .loading-state {
    color: #1976d2;
  }

  .error-state {
    color: #d32f2f;
    
    p {
      color: #d32f2f;
    }
  }

  .empty-state {
    color: #757575;
    
    p {
      color: #757575;
    }
  }

@media (max-width: 768px) {
  .preview-page {
    padding: 10px;
  }

  .header-content {
    width: 550px;
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }

  .device-selector .q-btn{
    font-size: 0.8rem;
  }
  
  .zoom-controls .q-btn {
    width: 30px;
    height: 30px;
    font-size: 0.8rem;
    color: #2c3e50;
  }

  .preview-controls {
    flex-direction: column;
    gap: 16px;
    font-size: 0.8rem;
  }

  .preview-frame {
    &.desktop, &.tablet, &.mobile {
      width: 100%;
      max-width: 375px;
    }
  }

  .site-info-panel {
    position: static;
    width: 100%;
    margin-top: 20px;
  }

  .hero-title {
    font-size: 32px;
  }

  .section-content {
    padding: 40px 20px;
  }
}
@media(max-width:480px){
  .header-content{
    width:360px;
  }
}

.body--dark{
  .preview-page{
    background:transparent;
  }

  .header-content{
    background: rgb(50, 50, 50);
    h1{
      color:white;
    }
    p{
      color: rgb(255,255,255,0.5)
    }
  }

  .preview-controls{
    background: rgb(50, 50, 50);
  }

  .zoom-level{
    color:#cfcfcf;
  }

  .info-item{
    label{
      color:#cfcfcf;
    }
  }
  .card-download-btn{
    background-color: rgb(4, 0, 154);
    color:#fff;
  }

  // 다크모드에서 프로젝트 미리보기 상태 스타일
  .loading-state,
  .error-state,
  .empty-state {
    p {
      color: rgba(236, 240, 241, 0.8);
    }
  }

  .loading-state {
    color: #64b5f6;
  }

  .error-state {
    color: #ef5350;
    
    p {
      color: #ef5350;
    }
  }

  .empty-state {
    color: #bdbdbd;
    
    p {
      color: #bdbdbd;
    }
  }
}
</style>
