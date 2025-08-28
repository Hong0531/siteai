<template>
  <q-page class="projects-page">
    <div class="page-header">
      <h1>프로젝트</h1>
      <p>내가 만든 웹사이트 프로젝트들을 관리하세요</p>
    </div>

    <!-- 로딩 상태 -->
    <div v-if="loading" class="loading-container">
      <q-spinner-dots size="50px" class="project-dots-white" />
      <p>프로젝트를 불러오는 중...</p>
    </div>

    <!-- 프로젝트가 없을 때 -->
    <div v-else-if="projects.length === 0" class="empty-state">
      <q-icon name="folder_open" size="80px" class="folder_open-icon" />
      <h3>아직 프로젝트가 없습니다</h3>
      <p>새로운 웹사이트를 만들어보세요!</p>
      <q-btn 
        label="사이트 만들기" 
        class="create-site-btn"
        @click="createNewSite"
      >
        <q-icon name="add" class="hover-icon" />
      </q-btn>
    </div>

    <!-- 프로젝트 그리드 -->
    <div v-else class="projects-grid">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <div class="project-header">
          <div class="project-type">
            <q-chip 
              :color="getProjectTypeColor(project.type)"
              text-color="white" 
              :label="getProjectTypeLabel(project.type)"
              size="sm"
            />
          </div>
          <div class="project-status">
            <q-chip 
              :color="getStatusColor(project.status)" 
              text-color="white" 
              :label="getStatusLabel(project.status)"
              size="sm"
            />
          </div>
        </div>
        
        <h3>{{ project.name }}</h3>
        <p>{{ project.description }}</p>
        
        <div class="project-meta">
          <span class="created-date">
            <q-icon name="schedule" size="16px" />
            {{ formatDate(project.createdAt) }}
          </span>
          <!-- 게시된 프로젝트의 경우 사이트 URL 표시 -->
          <div v-if="project.status === 'published'" class="site-url">
            <q-icon name="link" size="16px" />
            <a 
              href="#" 
              @click.prevent="openSite(project.id)"
              class="url-link"
            >
              사이트 보기
            </a>
          </div>
        </div>
        
        <div class="project-actions">
          <q-btn 
            color="primary" 
            class="edit-btn"
            icon="edit"
            @click="editProject(project.id)"
          />
          <q-btn 
            outline
            class="visib-btn"
            icon="visibility"
            @click="previewProject(project.id)"
          />
          <!-- 게시/게시 취소 버튼 -->
          <q-btn 
            v-if="project.status === 'published'"
            outline
            color="negative"
            class="publish-btn unpublish-btn"
            icon="public_off"
            @click="unpublishProject(project.id)"
            title="게시 취소"
            :data-project-id="project.id"
          />
          <q-btn 
            v-else
            outline
            color="positive"
            class="publish-btn"
            icon="publish"
            @click="publishProject(project.id)"
            title="게시"
          />
          <q-btn 
            outline
            class="del-btn"
            icon="delete"
            @click="deleteProject(project.id)"
            title="프로젝트 삭제"
          />
        </div>
      </div>
    </div>

    <!-- 에러 상태 -->
    <div v-if="error" class="error-state">
      <q-icon name="error" size="80px" color="rgba(255,255,255,0.7)" />
      <h3>오류가 발생했습니다</h3>
      <p>{{ error }}</p>
      <q-btn 
        color="white" 
        text-color="primary" 
        label="다시 시도" 
        icon="refresh"
        @click="fetchProjects"
      />
    </div>
  </q-page>
</template>

<script>
import { defineComponent, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from 'src/stores/project'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import api from '@/services/api'

export default defineComponent({
  name: 'ProjectsPage',
  setup() {
    const router = useRouter()
    const projectStore = useProjectStore()
    const { projects, loading, error } = storeToRefs(projectStore)
    const $q = useQuasar()

    onMounted(async () => {
      await fetchProjects()
    })

    const fetchProjects = async () => {
      await projectStore.fetchProjects()
    }

    const createNewSite = () => {
      router.push('/create')
    }

    const editProject = (projectId) => {
      router.push(`/editor/${projectId}`)
    }

    const previewProject = (projectId) => {
      router.push(`/view/${projectId}`)
    }

    // 프로젝트 삭제
    const deleteProject = async (projectId) => {
      try {
        // 프로젝트 상태 확인
        const project = projects.value.find(p => p.id === projectId);
        
        if (project?.status === 'published') {
          $q.notify({
            type: 'warning',
            message: '게시된 프로젝트는 삭제할 수 없습니다. 먼저 게시를 취소해주세요.',
            position: 'top',
            timeout: 5000,
            actions: [
              {
                label: '게시 취소하기',
                color: 'white',
                handler: () => {
                  // 게시 취소 함수 직접 호출
                  unpublishProject(projectId);
                }
              }
            ]
          });
          return;
        }
        
        if (confirm('정말로 이 프로젝트를 삭제하시겠습니까?\n\n이 작업은 되돌릴 수 없습니다.')) {
          await projectStore.deleteProject(projectId)
          
          $q.notify({
            type: 'positive',
            message: '프로젝트가 삭제되었습니다',
            position: 'top'
          })
          
          // 목록 새로고침
          await fetchProjects()
        }
      } catch (error) {
        console.error('프로젝트 삭제에 실패했습니다:', error)
        
        if (error.response?.status === 400) {
          const errorData = error.response.data;
          
          if (errorData.hasPublications) {
            $q.notify({
              type: 'warning',
              message: '게시된 프로젝트는 삭제할 수 없습니다. 먼저 게시를 취소해주세요.',
              position: 'top',
              timeout: 8000
            });
          } else if (errorData.constraintError) {
            $q.notify({
              type: 'warning',
              message: '프로젝트와 관련된 데이터가 있어 삭제할 수 없습니다. 관리자에게 문의해주세요.',
              position: 'top',
              timeout: 8000
            });
          } else {
            $q.notify({
              type: 'warning',
              message: errorData.error || '프로젝트를 삭제할 수 없습니다.',
              position: 'top',
              timeout: 5000
            });
          }
        } else if (error.response?.status === 500) {
          $q.notify({
            type: 'negative',
            message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
            position: 'top',
            timeout: 8000
          });
        } else {
          const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || '프로젝트 삭제에 실패했습니다'
          $q.notify({
            type: 'negative',
            message: errorMessage,
            position: 'top',
            timeout: 5000
          });
        }
      }
    }

    const getProjectTypeColor = (type) => {
      const colors = {
        portfolio: 'purple',
        business: 'blue',
        blog: 'green',
        ecommerce: 'orange',
        landing: 'teal'
      }
      return colors[type] || 'grey'
    }

    const getProjectTypeLabel = (type) => {
      const labels = {
        portfolio: '포트폴리오',
        business: '비즈니스',
        blog: '블로그',
        ecommerce: '쇼핑몰',
        landing: '랜딩페이지'
      }
      return labels[type] || '기타'
    }

    const getStatusColor = (status) => {
      const colors = {
        draft: 'grey',
        published: 'positive',
        archived: 'warning'
      }
      return colors[status] || 'grey'
    }

    const getStatusLabel = (status) => {
      const labels = {
        draft: '초안',
        published: '게시됨',
        archived: '보관됨'
      }
      return labels[status] || '알 수 없음'
    }

    const formatDate = (dateString) => {
      if (!dateString) return '날짜 없음'
      const date = new Date(dateString)
      return date.toLocaleDateString('ko-KR')
    }

    // 프로젝트 게시
    const publishProject = async (projectId) => {
      try {
        const confirmed = confirm('정말로 이 프로젝트를 게시하시겠습니까?')
        if (!confirmed) return
        
        const response = await api.post(`/projects/${projectId}/publish`)
        
        $q.notify({
          type: 'positive',
          message: '프로젝트가 게시되었습니다',
          position: 'top'
        })
        
        // 목록 새로고침
        await fetchProjects()
      } catch (error) {
        console.error('프로젝트 게시에 실패했습니다:', error)
        
        if (error.response?.status === 500) {
          $q.notify({
            type: 'negative',
            message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
            position: 'top',
            timeout: 8000
          })
        } else {
          const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || '프로젝트 게시에 실패했습니다'
          $q.notify({
            type: 'negative',
            message: errorMessage,
            position: 'top',
            timeout: 5000
          })
        }
      }
    }

    // 프로젝트 게시 취소
    const unpublishProject = async (projectId) => {
      try {
        const confirmed = confirm('정말로 이 프로젝트의 게시를 취소하시겠습니까?')
        if (!confirmed) return
        
        const response = await api.post(`/projects/${projectId}/unpublish`)
        
        $q.notify({
          type: 'positive',
          message: '프로젝트 게시가 취소되었습니다',
          position: 'top'
        })
        
        // 목록 새로고침
        await fetchProjects()
      } catch (error) {
        console.error('프로젝트 게시 취소에 실패했습니다:', error)
        
        if (error.response?.status === 500) {
          $q.notify({
            type: 'negative',
            message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
            position: 'top',
            timeout: 8000
          })
        } else {
          const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || '프로젝트 게시 취소에 실패했습니다'
          $q.notify({
            type: 'negative',
            message: errorMessage,
            position: 'top',
            timeout: 5000
          })
        }
      }
    }

    // 게시된 사이트 열기 - 실제 URL 생성
    const openSite = async (projectId) => {
      try {
        // 먼저 해당 프로젝트의 Publication 정보 조회
        const publicationResponse = await api.get(`/projects/publications`)
        
        // projectId에 해당하는 Publication 찾기
        const publication = publicationResponse.data.publications?.find(p => p.projectId === projectId)
        
        if (!publication) {
          $q.notify({
            type: 'warning',
            message: '게시된 사이트를 찾을 수 없습니다. 프로젝트를 먼저 게시해주세요.',
            position: 'top'
          });
          return;
        }
        
        // Publication ID로 HTML 코드 조회
        const response = await api.get(`/projects/publications/${publication.id}/code`)
        
        if (response.data.success) {
          // 실제 사이트 URL 생성
          const siteUrl = `${window.location.protocol}//${window.location.host}/site/${publication.id}`
          
          // 새 탭에서 HTML 렌더링
          const newWindow = window.open(siteUrl, '_blank')
          
          // HTML 문자열을 완전히 분리하여 Vue 컴파일러 오류 방지
          const title = response.data.title || '게시된 사이트'
          const description = response.data.description || ''
          const htmlCode = response.data.htmlCode
          
          // HTML 문자열을 배열로 분리하여 안전하게 처리 - 태그 쪼개기
          const htmlParts = [
            '<!DOCTYPE html>',
            '<html lang="ko">',
            '<head>',
            '  <meta charset="UTF-8">',
            '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
            `  <title>${title}</title>`,
            `  <meta name="description" content="${description}">`,
            '<style>',
            '  body { margin:0; padding:0; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; line-height:1.6; }',
            '</sty' + 'le>',        // ✅ 쪼개기
            '</head>',
            '<body>',
            htmlCode ?? '',
            '<scr' + 'ipt>',
            `  console.log("게시된 사이트: ${title}");`,
            '</scr' + 'ipt>',       // ✅ 쪼개기
            '</body>',
            '</html>'
          ]
          
          newWindow.document.write(htmlParts.join('\n'))
          newWindow.document.close()
          
          // URL을 실제 사이트 URL로 변경
          newWindow.history.replaceState(null, title, siteUrl)
        }
      } catch (error) {
        console.error('사이트 열기 실패:', error)
        
        if (error.response?.status === 404) {
          $q.notify({
            type: 'warning',
            message: '게시된 사이트를 찾을 수 없습니다. 프로젝트를 먼저 게시해주세요.',
            position: 'top'
          });
        } else if (error.response?.status === 500) {
          $q.notify({
            type: 'negative',
            message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
            position: 'top'
          });
        } else {
          const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || '사이트를 열 수 없습니다'
          $q.notify({
            type: 'negative',
            message: errorMessage,
            position: 'top'
          });
        }
      }
    }

    return {
      projects,
      loading,
      error,
      fetchProjects,
      createNewSite,
      editProject,
      previewProject,
      deleteProject,
      publishProject,
      unpublishProject,
      openSite,
      getProjectTypeColor,
      getProjectTypeLabel,
      getStatusColor,
      getStatusLabel,
      formatDate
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
   h1, h2, h3, h4, h5, h6 {
     color: #ecf0f1;
  }
  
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

.projects-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px;
  margin-bottom:50px;
}

.page-header {
  text-align: center;
  color: rgb(0, 0, 0);
  margin-bottom: 30px;
  padding: 20px 30px;

  h1 {
    font-size: 40px;
    font-weight: 700;
    margin: 0;
  }

  p {
    font-size: 16px;
    opacity: 0.8;
    margin: 0;
  }
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgb(0, 0, 0);
  padding: 60px 20px;

  p {
    margin-top: 16px;
    font-size: 16px;
    opacity: 0.8;
  }
}

.project-dots-white{
  color:rgb(119, 172, 241);
}

.folder_open-icon{
  color: rgb(119, 172, 241);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgb(0, 0, 0);
  padding: 60px 20px;
  text-align: center;

  h3 {
    font-size: 24px;
    font-weight: 600;
    margin: 20px 0 12px 0;
  }

  p {
    font-size: 16px;
    opacity: 0.8;
    margin: 0 0 24px 0;
  }

  .create-site-btn {
    position: relative;
    transition: all 0.3s ease;
    border-radius: 12px;
    padding: 12px 20px;
    color: white;
    background: rgb(119, 172, 241);

    .hover-icon {
      opacity: 0;
      transform: scale(0.8);
      transition: all 0.3s ease;
      margin-left: 0;
      width: 0;
      overflow: hidden;
    }

    &:hover {
      padding: 12px 20px;
      
      .hover-icon {
        opacity: 1;
        transform: scale(1);
        margin-left: 8px;
        width: 20px;
      }
    }
  }
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgb(0, 0, 0);
  padding: 60px 20px;
  text-align: center;

  h3 {
    font-size: 24px;
    font-weight: 600;
    margin: 20px 0 12px 0;
  }

  p {
    font-size: 16px;
    opacity: 0.8;
    margin: 0 0 24px 0;
  }
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
}

.project-card {
  height: 280px;
  background: rgba(255, 255, 255, 0.95);
  border:1px solid rgb(119, 172, 241,0.5);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
  border:1px solid rgb(119, 172, 241);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }

  .project-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
  }

  h3 {
    font-size: 20px;
    font-weight: 600;
    color: #2c3e50;
    margin: 0 0 12px 0;
  }

  p {
    font-size: 14px;
    color: #7f8c8d;
    margin: 0 0 16px 0;
    line-height: 1.5;
  }

  .project-meta {
    margin-bottom: 20px;

    .created-date {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: #95a5a6;
      margin-bottom: 8px;
    }

    .site-url {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: #77ACF1;

      .url-link {
        color: #77ACF1;
        text-decoration: none;
        font-weight: 500;
        transition: color 0.2s ease;

        &:hover {
          color: #5a8fd8;
          text-decoration: underline;
        }
      }
    }
  }

}

.project-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 0px 20px;
  position: absolute;
  bottom: 20px;
  left: 0px;

  .q-btn {
    flex: 1;
    min-width: 80px;
  }
}

.edit-btn{
  
  padding:0;
}
.del-btn{
  color:red;
  padding:0;
}

.visib-btn{
  font-size: 10px;
  color:#77ACF1;
  box-shadow: none;
  padding:0;
}

.publish-btn{
  padding:0;
}

@media (max-width: 768px) {
  .projects-page {
    padding: 16px;
  }

  .page-header h1 {
    font-size: 28px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 5px 15px;
  }

  .project-card {
    padding: 20px;
  }

  .project-actions{
    display: flex;
    flex-direction: row;
  }
}

@media (max-width:480px){
  .page-header{
    h1{
      font-size: 30px;
    }
  }
  .projects-grid{
    margin: 5px 20px;
  }
  .project-actions{
    display: flex;
    flex-direction: row;
  }
  
  .project-card {
    height: 320px;
  }
}

//추후 다크모드 추가
.body--dark{
  .project-card{
    background: rgb(45, 45, 45);
    h3{
      color:#fff;
    }
  }
  .project-meta{
    color: #fff;
  }
  .created-date{
      color: #95a5a6;
  }
  .del-btn{
    color:red;
    border:1px solid red;
  }
}
</style>
