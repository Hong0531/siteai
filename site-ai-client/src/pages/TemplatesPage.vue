<template>
  <q-page class="templates-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-info">
          <h1 class="page-title">템플릿 갤러리</h1>
          <p class="page-subtitle">다양한 템플릿 중에서 선택하여 빠르게 시작하세요</p>
        </div>
        <div class="header-actions">
          <q-input
            v-model="searchQuery"
            placeholder="템플릿 검색..."
            outlined
            class="search-input"
          >
            <template v-slot:prepend>
              <q-icon name="search" />
            </template>
          </q-input>
        </div>
      </div>
    </div>

    <!-- 필터 섹션 -->
    <div class="filter-section">
      <div class="filter-content">
        <div class="category-filters">
          <q-btn
            v-for="category in categories"
            :key="category.id"
            :class="{ 'active': selectedCategory === category.id }"
            :label="category.name"
            @click="selectCategory(category.id)"
            class="category-btn"
          />
        </div>

        <!-- <div class="sort-options">
          <q-select
            v-model="sortBy"
            :options="sortOptions"
            label="정렬"
            outlined
            dense
            class="sort-select"
          />
        </div> -->
      </div>
    </div>

    <!-- 템플릿 그리드 -->
    <div class="templates-grid">
      <div
        v-for="template in filteredTemplates"
        :key="template.id"
        class="template-card"
        @click="selectTemplate(template)"
      >
        <div class="template-preview">
          <img :src="template.preview" :alt="template.name" />
          <div class="template-overlay">
            <q-btn round icon="visibility" class="visibility-btn" @click.stop="previewTemplate(template)" />
            <q-btn
              round
              :icon="template.isLiked ? 'favorite' : 'favorite'"
              :color="template.isLiked ? 'red' : 'red'"
              @click.stop="toggleFavorite(template)"
            />
          </div>
        </div>

        <div class="template-info">
          <div class="template-header">
            <h3 class="template-name">{{ template.name }}</h3>
            <div class="template-likes">
              <q-icon name="favorite" color="red" size="16px" />
              <span>{{ template.likes || 0 }}</span>
            </div>
          </div>

          <p class="template-description">{{ template.description }}</p>

          <div class="template-tags">
            <q-chip
              v-for="tag in template.tags"
              :key="tag"
              :label="'# '+tag"
              class="tags-block"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- 템플릿 미리보기 다이얼로그 -->
    <q-dialog v-model="showPreview" maximized>
      <div class="dialog-wrapper">
          <q-card flat class="preview-dialog">
            <q-card-section class="preview-header">
              <div class="preview-title">
                <h2>{{ selectedTemplate?.name }}</h2>
                <p>{{ selectedTemplate?.description }}</p>
              </div>
              <div class="preview-header-btns">
                <q-btn icon="close" color="gray" class="x-header-btn" flat round dense v-close-popup />
                <q-btn
                  flat
                  class="add-header-btn"
                  label="사용하기"
                  @click="useTemplate(selectedTemplate)"
                  v-close-popup
                />
              </div>
            </q-card-section>

                         <div class="transparent-bg">
               <q-card-section class="preview-content scrollable">
                                   <div v-if="selectedTemplate?.htmlContent" class="template-preview-frame">
                    <div class="preview-content-wrapper">
                      <div class="preview-html" v-html="selectedTemplate.htmlContent"></div>
                      <div v-if="selectedTemplate.cssContent" class="preview-css">
                        <h4>CSS 스타일:</h4>
                        <pre><code>{{ selectedTemplate.cssContent }}</code></pre>
                      </div>
                      <div v-if="selectedTemplate.jsContent" class="preview-js">
                        <h4>JavaScript 코드:</h4>
                        <pre><code>{{ selectedTemplate.jsContent }}</code></pre>
                      </div>
                    </div>
                  </div>
                 <div v-else class="preview-image">
                   <img :src="selectedTemplate?.preview" :alt="selectedTemplate?.name" />
                   <div class="no-content-message">
                     <q-icon name="code" size="48px" color="grey-5" />
                     <p>HTML 콘텐츠가 없습니다</p>
                   </div>
                 </div>
               </q-card-section>
             </div>
          </q-card>
        </div>
    </q-dialog>
  </q-page>
</template>

<script>
import { defineComponent, ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'
import { useProjectStore } from '@/stores/project'
import { likesApi } from '@/services/likesApi'
import { templateApi } from '@/services/templateApi'



export default defineComponent({
  name: 'TemplatesPage',

  setup() {
    const router = useRouter()
    const route = useRoute()
    const $q = useQuasar()
    const auth = useAuthStore()
    const projectStore = useProjectStore()

    const searchQuery = ref('')
    const selectedCategory = ref('all')
    const sortBy = ref('popular')
    const showPreview = ref(false)
         const selectedTemplate = ref(null)

    const categories = ref([
      { id: 'all', name: '전체' },
      { id: 'portfolio', name: '포트폴리오' },
      { id: 'business', name: '기업 사이트' },
      { id: 'blog', name: '블로그' },
      { id: 'ecommerce', name: '쇼핑몰' },
      { id: 'landing', name: '랜딩 페이지' }
    ])

    const sortOptions = ref([
      { label: '인기순', value: 'popular' },
      { label: '최신순', value: 'newest' },
      { label: '좋아요순', value: 'likes' },
      { label: '다운로드순', value: 'downloads' }
    ])

    const templates = ref([])

    const filteredTemplates = computed(() => {
      let filtered = templates.value

      // 카테고리 필터
      if (selectedCategory.value !== 'all') {
        filtered = filtered.filter(template => template.category === selectedCategory.value)
      }

      // 검색 필터
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(template =>
          template.name.toLowerCase().includes(query) ||
          template.description.toLowerCase().includes(query) ||
          template.tags.some(tag => tag.toLowerCase().includes(query))
        )
      }

      // 정렬
      filtered.sort((a, b) => {
        switch (sortBy.value) {
          case 'popular':
            return (b.likeCount || 0) - (a.likeCount || 0)
          case 'newest':
            return new Date(b.createdAt) - new Date(a.createdAt)
          case 'likes':
            return (b.likeCount || 0) - (a.likeCount || 0)
          case 'downloads':
            return (b.downloadCount || 0) - (a.downloadCount || 0)
          default:
            return 0
        }
      })

      return filtered
    })

    const selectCategory = (categoryId) => {
      selectedCategory.value = categoryId
    }

         const selectTemplate = (template) => {
       console.log('selectTemplate 호출:', template)
       console.log('HTML 콘텐츠 존재 여부:', !!template.htmlContent)
       selectedTemplate.value = template
       showPreview.value = true
     }



    const previewTemplate = (template) => {
      selectedTemplate.value = template
      showPreview.value = true
    }

    const toggleFavorite = async (template) => {
      if (!auth.isAuthenticated) {
        router.push('/signin')
        return
      }

      try {
        console.log('좋아요 토글:', template.name)

        // API 호출하여 좋아요 상태 변경
        const response = await likesApi.toggleTemplateLike(template.id)

        // 로컬 상태 업데이트 (API 응답 기반으로 수정)
        template.isLiked = response.liked || !template.isLiked
        template.likeCount = response.likeCount || template.likeCount
        template.likes = template.likeCount // UI 표시용

        // 성공 알림
        $q.notify({
          type: 'positive',
          message: template.isLiked ? '좋아요를 추가했습니다' : '좋아요를 취소했습니다',
          position: 'top',
          timeout: 2000
        })

        console.log('좋아요 토글 성공:', response)
      } catch (error) {
        console.error('좋아요 토글 실패:', error)

        // 실패 알림
        $q.notify({
          type: 'negative',
          message: '지원하지 않는 기능입니다.',
          position: 'top',
          timeout: 3000
        })
      }
    }

    const useTemplate = async (template) => {
      if (!auth.isAuthenticated) {
        router.push('/signin')
        return
      }

      console.log('TemplatesPage - useTemplate 호출:', template)
      console.log('템플릿 전체 데이터:', template)

      try {
        const project = await projectStore.createProject({
          name: template.name,
          description: template.description,
          templateId: template.id
        })

        console.log('TemplatesPage - 생성된 프로젝트:', project)

        if (project?.id) {
          // 템플릿에서 HTML 콘텐츠 추출
          let html = template.htmlContent

          // htmlContent가 없으면 selectedTemplate에서 다시 시도
          if (!html && selectedTemplate.value) {
            html = selectedTemplate.value.htmlContent
            console.log('selectedTemplate에서 HTML 추출:', html?.length)
          }

          // 여전히 없으면 templates 배열에서 찾기
          if (!html) {
            const originalTemplate = templates.value.find(t => t.id === template.id)
            if (originalTemplate) {
              html = originalTemplate.htmlContent
              console.log('templates 배열에서 HTML 추출:', html?.length)
            }
          }

          console.log('TemplatesPage - 최종 HTML 길이:', html?.length)

          if (html) {
            try {
              console.log('TemplatesPage - HTML 코드 저장 시작')
              const saveResult = await projectStore.saveCode(project.id, html)
              console.log('TemplatesPage - HTML 코드 저장 결과:', saveResult)
            } catch (e) {
              console.error('TemplatesPage - 초기 HTML 저장 실패:', e)
              console.error('에러 상세:', e.response?.data)
              // HTML 저장 실패해도 프로젝트는 생성되었으므로 편집 페이지로 이동
              console.warn('HTML 저장 실패했지만 프로젝트는 생성됨, 편집 페이지로 이동')
            }
          } else {
            console.warn('HTML 콘텐츠를 찾을 수 없습니다. 템플릿 ID:', template.id)
            $q.notify({
              type: 'warning',
              message: '템플릿 HTML을 찾을 수 없습니다. 편집 페이지에서 직접 작성해주세요.',
              position: 'top',
              timeout: 3000
            })
          }

          console.log('TemplatesPage - 편집 페이지로 이동:', `/editor/${project.id}`)
          router.push(`/editor/${project.id}`)
        } else {
          console.error('TemplatesPage - 프로젝트 생성 실패')
          // 프로젝트 생성 실패 시 사용자에게 알림
          $q.notify({
            type: 'negative',
            message: '프로젝트 생성에 실패했습니다. 다시 시도해주세요.',
            position: 'top'
          })
        }
      } catch (error) {
        console.error('TemplatesPage - useTemplate 전체 오류:', error)
      }
    }

    // 좋아요 상태 초기화
    const initializeLikeStatus = async () => {
      try {
        for (const template of templates.value) {
          try {
            const status = await likesApi.getTemplateLikeStatus(template.id)
            template.isLiked = status.liked || false  // status.isLiked → status.liked로 수정
          } catch (apiError) {
            console.warn(`템플릿 ${template.id} 좋아요 상태 확인 실패:`, apiError)
            // API 실패 시에도 기본값으로 설정하여 아이콘이 보이도록 함
            template.isLiked = false
          }
        }
      } catch (error) {
        console.error('좋아요 상태 초기화 실패:', error)
        // 에러가 발생해도 기본값으로 초기화
        for (const template of templates.value) {
          template.isLiked = false
        }
      }
    }

    const loadTemplates = async () => {
      try {
        const response = await templateApi.getTemplates({
          limit: 50, // 충분한 수의 템플릿 로드
          sortBy: 'createdAt',
          sortOrder: 'DESC'
        })

        if (response.success && response.data?.templates) {
          templates.value = response.data.templates.map(template => ({
            ...template,
            isLiked: false, // 초기값
            likes: template.likeCount || 0, // UI 표시용
            downloads: template.downloadCount || 0, // UI 표시용
            preview: template.thumbnail || '/images/default-template.png' // 기본 이미지
          }))

          // 디버깅: 첫 번째 템플릿의 구조 확인
          if (templates.value.length > 0) {
            const firstTemplate = templates.value[0]
            console.log('첫 번째 템플릿 구조:', {
              id: firstTemplate.id,
              name: firstTemplate.name,
              hasHtmlContent: !!firstTemplate.htmlContent,
              htmlContentLength: firstTemplate.htmlContent?.length,
              allKeys: Object.keys(firstTemplate)
            })
          }
        } else {
          console.warn('템플릿 데이터 로드 실패:', response)
          templates.value = []
        }
      } catch (error) {
        console.error('템플릿 로드 오류:', error)
        templates.value = []
      }
    }

    onMounted(async () => {
      // URL 쿼리 파라미터에서 카테고리 확인
      if (route.query.category) {
        selectedCategory.value = route.query.category
      }

      // 템플릿 데이터 로드
      await loadTemplates()

      // 로그인한 사용자의 경우 좋아요 상태 초기화
      if (auth.isAuthenticated) {
        try {
          await initializeLikeStatus()
        } catch (error) {
          console.error('좋아요 상태 초기화 실패:', error)
        }
      }
    })

                 return {
          searchQuery,
          selectedCategory,
          sortBy,
          showPreview,
          selectedTemplate,
          categories,
          sortOptions,
          filteredTemplates,
          selectCategory,
          selectTemplate,
          previewTemplate,
          toggleFavorite,
          useTemplate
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
      background: rgba(111, 49, 49, 0.1);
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

.templates-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px;
  margin-bottom:50px;
}

.page-header {
  margin-bottom: 30px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  backdrop-filter: blur(20px);
  padding: 30px 50px 30px 50px;
  background: linear-gradient(90deg ,#fff 0%, rgb(119, 172, 241, 0.2) 4%, rgb(119, 172, 241, 0.5) 20% , rgb(119, 172, 241, 0.2) 96%, #fff 100%);
}

.header-info {
  flex: 1;
}

.page-title {
  color: #000000;
  font-size: 40px;
  font-weight: 700;
  margin: 0;
}

.page-subtitle {
  color: #000000;
  font-size: 16px;
  margin-bottom: 10px;
}

.header-actions{
  border-radius: 200px;
}

.search-input {
  width: 500px;
  border-radius: 5px;
  background-color: rgb(255, 255, 255, 0.8);
}

.search-input .q-field {
  border-radius: 200px;
  overflow: hidden; /* 모서리 밖으로 안 삐져나가게 */
}

.search-input .q-field__control {
  border-radius: 200px;
}

.filter-section {
  margin-bottom: 30px;
}

.filter-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.category-filters {
  display: flex;
  gap: 12px;
}

.category-btn {
  border-radius: 20px;
  font-weight: 500;

  &.active {
    background: white;
    color: rgb(65, 140, 238);
  }
}

.sort-select {
  width: 150px;

  .q-field__control {
    border-radius: 12px;
  }
}

.templates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
}

.template-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }
}

.template-preview {
  position: relative;
  height: 250px;
  background: #f8f9fa;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.template-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.template-card:hover .template-overlay {
  opacity: 1;
}

.template-overlay .q-btn {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.9);
  transition: all 0.3s ease;
}

.template-overlay .q-btn:hover {
  transform: scale(1.1);
}

.template-overlay .q-btn.favorite {
  background: rgba(231, 76, 60, 0.9);
  color: white;
}

.template-overlay .q-btn.favorite_border {
  background: rgba(255, 255, 255, 0.9);
  color: #e74c3c;
}

.template-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #ff6b6b;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;

  &.new {
    background: #3EDBF0;
  }
}

.template-info {
  padding: 24px;
}

.template-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.using-btn{
  background-color: rgba(36, 31, 162, 0.7);
  border-radius: 8px;
  color: #fff;
}

.tags-block{
  font-size: 10px;
  background-color: rgb(119, 172, 241, 0.3);
  color: #3e3e3e;
}

.template-name {
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  flex: 1;
}

.template-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #7f8c8d;
}

.template-description {
  font-size: 14px;
  color: #7f8c8d;
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.template-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.template-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.template-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: #7f8c8d;
}

.visibility-btn{
  background-color: white;
  color: rgb(4, 0, 154, 0.7)
}

.preview-dialog {
  width: 90%;
  height: 90%;
  margin: 10px 0;
  border-radius: 10px;
  overflow: hidden;
  background: linear-gradient(180deg, rgb(255,255,255) 13%,rgb(255,255,255,0.8) 40%);
}

.dialog-wrapper {
  position: fixed;   // dialog 포털 기준
  top: 0;
  left: 0;
  width: 100vw;
  min-height: 100vh;
  padding: 10px;    // 화면 가장자리 여백
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 0; // wrapper는 모서리 없음
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: linear-gradient(90deg, rgb(119, 172, 241, 0.2) 0%, rgb(119, 172, 241, 0.5) 20% , rgb(119, 172, 241, 0.2) 100%);
  color: rgb(0, 0, 0);
}

.preview-title {
  border-radius:20px;
  h2 {
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 0 10px;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
    margin: 0 0 0 10px;
  }
}

.transparent-bg{
  background-color: #fff;
}

.preview-content {
  padding: 40px;
  text-align: center;
}

.preview-content.scrollable{
  max-height:80vh;
  overflow-y:auto;
}

.preview-header-btns{
  display:flex;
  flex-direction: column;
}

.x-header-btn{
  position:absolute;
  top:10px;
  right:10px;
  color:#000000;
}

.add-header-btn{
  position:absolute;
  bottom:15px;
  right:20px;
  padding: 0 20px 0 20px;
  background-color: rgb(4, 0, 154, 0.6);
  color:#fff;
  transition: all 0.3s ease;
}

.preview-image {
  max-width: 800px;
  margin: 0 auto;

  img {
    width: 100%;
    height: auto;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }
}

.preview-actions {
  text-align: center;
  padding: 20px 40px;
}

.pageUp-btn{
  border-radius: 100%;
  padding: 10px;
  background-color: rgb(4, 0, 154, 0.4);
  color: #fff;
}
@media (max-width: 768px) {
  .templates-page {
    padding: 15px;
  }

  .header-content {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }

  .search-input {
    width: 100%;
  }

  .filter-content {
    flex-direction: column;
    gap: 20px;
  }


  .category-filters {
    flex-wrap: wrap;
    justify-content: center;
  }

  .templates-grid {
    grid-template-columns: 1fr;
  }

  .preview-content {
    padding: 20px;
  }
}

@media (max-width: 480px){
  .header-info{
    text-align: left;
    margin-top:-25px;
    margin-left:-40px;
  }
  .page-title{
    font-size: 30px;
  }
  .page-subtitle{
    font-size: 13px;
  }
  .search-input{
    font-size: 13px;
  }
  .category-filters{
    display: grid;
    grid-template-columns: repeat(3,1fr);
  }
  .template-card{
    margin: 5px 20px;
  }
  .template-info{
    padding: 10px 20px 0 20px;
  }
  .preview-title{
    h2{
      font-size: 20px;
    }
    p{
      width: 250px;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  .add-header-btn{
    font-size: 12px;
    font-weight: 700;
    position:absolute;
    right:10px;
    background-color: rgb(119, 172, 241);
    color:#fff;
    transition: all 0.3s ease;
  }

  .category-btn{
    font-size: 12px;
  }
}

.body--dark{

  .preview-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    background: #444;
    color: #e9e9e9;
  }

  .pageUp-btn{
    border:2px solid rgb(90, 90, 90);
  }
  .page-header{
    background-color: rgb(176, 176, 176);
  }
  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    backdrop-filter: blur(20px);
    padding: 30px 50px 30px 50px;
    background: linear-gradient(90deg ,rgb(255,255,255,0.1) 0%, rgb(119, 172, 241, 0.2) 4%, rgb(119, 172, 241, 0.5) 20% , rgb(119, 172, 241, 0.2) 96%, rgb(255,255,255,0.1)  100%);
  }

  // 셀렉트 박스 다크모드
  .q-select {
    .q-field__control {
      background: rgba(60, 60, 60, 0.8) !important;
      color: #000000 !important;
    }

    .q-field__native {
      color: #ecf0f1 !important;
    }

    .q-field__label {
      color: rgba(0, 0, 0, 0.7) !important;
    }
  }

  .transparent-bg{
    background: #222;
  }
  .template-card{
    background: #3e3e3e;
  }
  .template-preview{
    background: #515151;
  }
  .tags-block,
  .template-name{
    color:rgb(236, 236, 236);
  }
  .template-description{
    color:#ababab;
  }
  .visibility-btn{
    background:#515151;
    color:white;
  }

  .search-input {
    background-color: rgba(100, 100, 100, 0.8);
  }
}

.template-likes {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #7f8c8d;
  font-weight: 600;
}

 .template-likes .q-icon {
   color: #e74c3c;
 }

 .template-preview-frame {
   width: 100%;
   height: 100%;
   min-height: 500px;
 }

 .preview-iframe {
   width: 100%;
   height: 100%;
   min-height: 500px;
   border: none;
   border-radius: 8px;
   box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
 }

 .no-content-message {
   text-align: center;
   padding: 40px;
   color: #7f8c8d;
 }

   .no-content-message p {
    margin: 16px 0 0 0;
    font-size: 16px;
  }

  .preview-content-wrapper {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
  }

  .preview-html {
    margin-bottom: 30px;
    padding: 20px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    background: #fff;
    min-height: 300px;
  }

  .preview-css,
  .preview-js {
    margin-bottom: 20px;
    padding: 20px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    background: #f8f9fa;
  }

  .preview-css h4,
  .preview-js h4 {
    margin: 0 0 15px 0;
    color: #2c3e50;
    font-size: 16px;
    font-weight: 600;
  }

  .preview-css pre,
  .preview-js pre {
    margin: 0;
    padding: 15px;
    background: #2c3e50;
    color: #ecf0f1;
    border-radius: 6px;
    overflow-x: auto;
    font-size: 14px;
    line-height: 1.4;
  }

  .preview-css code,
  .preview-js code {
    font-family: 'Courier New', monospace;
  }
</style>
