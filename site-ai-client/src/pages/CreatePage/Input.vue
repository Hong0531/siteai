<template>
  <q-page class="create-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <h1 class="page-title">AI 사이트 생성</h1>
      <p class="page-subtitle">AI의 도움을 받아 멋진 웹사이트를 만들어보세요</p>
    </div>

    <!-- 단계별 컨텐츠 -->
    <div class="content-container">
      <!-- 1단계: 사이트 타입 선택 -->
      <div v-if="currentStep === 1" class="step-content">
        <h2 class="step-title">사이트 타입을 선택하세요</h2>

        <div class="site-types-grid">
          <div
            v-for="type in siteTypes"
            :key="type.id"
            class="site-type-card"
            :class="{ 'selected': selectedSiteType === type.id }"
            @click="selectSiteType(type.id)"
          >
            <q-icon :name="type.icon" size="48px" class="type-icon" />
            <h3>{{ type.name }}</h3>
            <p>{{ type.description }}</p>
          </div>
        </div>
      </div>

      <!-- 2단계: AI 프롬프트 입력 -->
      <div v-if="currentStep === 2" class="step-content">
        <h2 class="step-title">무엇을 만들까요?</h2>

        <div class="prompt-section">
          <q-input
            v-model="aiPrompt"
            type="textarea"
            label="웹사이트 요구사항을 자세히 설명해주세요"
            placeholder="예: 미니멀한 디자인의 개발자 포트폴리오 사이트를 만들어주세요. 프로젝트 갤러리, 기술 스택, 연락처 섹션을 포함하고, 다크 테마를 사용해주세요."
            autogrow
            rows="6"
            class="prompt-textarea"
          />

          <div class="prompt-examples">
            <h3>💡 좋은 예시</h3>
            <div class="examples-list">
              <div
                v-for="example in promptExamples"
                :key="example.id"
                class="example-item"
                @click="useExample(example.text)"
              >
                {{ example.text }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3단계: 사이트 정보 입력 -->
      <div v-if="currentStep === 3" class="step-content">
        <h2 class="step-title">사이트 정보를 입력하세요</h2>

        <div class="site-info-form">
          <q-input
            v-model="siteInfo.title"
            label="사이트 제목"
            placeholder="예: 내 포트폴리오"
            class="form-input"
          />
          <q-input
            v-model="siteInfo.description"
            label="사이트 설명"
            placeholder="예: 개발자 포트폴리오 사이트"
            class="form-input"
          />
          <q-input
            v-model="siteInfo.contactEmail"
            label="연락처 이메일"
            placeholder="예: contact@example.com"
            class="form-input"
          />
        </div>
      </div>

      <!-- 4단계: 생성 완료 -->
      <div v-if="currentStep === 4" class="step-content">
        <div class="completion-section">
          <q-icon name="check_circle"/>
          <h2>사이트 생성이 완료되었습니다!</h2>
          <p>AI가 요청하신 웹사이트를 성공적으로 생성했습니다.</p>
            <div class="completion-actions">
             <q-btn
              class="goto-edit-btn"
              icon="edit"
              label="편집하기"
              @click="previewSite"
             />
           </div>
        </div>
      </div>
    </div>

    <!-- 네비게이션 버튼 -->
    <div class="navigation-actions" :class="{ 'single-button': currentStep === 1 }">
      <q-btn
        v-if="currentStep > 1"
        class="prev-next-btn"
        icon="arrow_back"
        label="이전"
        @click="previousStep"
      />
      <q-btn
        v-if="currentStep < 4"
        class="prev-next-btn"
        :class="{ 'ai-generate-btn': currentStep === 3 }"
        icon="arrow_forward"
        :icon-class="{ 'ai-generate-icon': currentStep === 3 }"
        :label="currentStep === 3 ? 'AI로 생성' : '다음'"
        :loading="loading"
        :disable="!canProceed || loading"
        @click="nextStep"
      />
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { aiApi } from 'src/services/aiApi'
import { useProjectStore } from 'src/stores/project'

export default defineComponent({
  name: 'Input',

  setup() {
    const router = useRouter()
    const $q = useQuasar()
    const projectStore = useProjectStore()

    const currentStep = ref(1)
    const selectedSiteType = ref(null)
    const aiPrompt = ref('')
    const loading = ref(false)
    const createdProjectId = ref(null)
    const siteInfo = ref({
      title: '',
      description: '',
      contactEmail: ''
    })

    const siteTypes = ref([
      {
        id: 'basic',
        name: '기본',
        description: '빈 템플릿으로 시작하여 직접 디자인',
        icon: 'add_circle'
      },
      {
        id: 'portfolio',
        name: '포트폴리오',
        description: '개인 또는 팀의 작업물을 보여주는 사이트',
        icon: 'person'
      },
      {
        id: 'business',
        name: '기업 사이트',
        description: '회사 소개 및 서비스를 위한 사이트',
        icon: 'business'
      },
      {
        id: 'blog',
        name: '블로그',
        description: '개인 또는 기업의 콘텐츠를 공유하는 사이트',
        icon: 'article'
      },
      {
        id: 'ecommerce',
        name: '쇼핑몰',
        description: '상품 판매를 위한 이커머스 사이트',
        icon: 'shopping_cart'
      }
    ])

    const promptExamples = ref([
      { id: 1, text: '미니멀한 디자인의 개발자 포트폴리오 사이트를 만들어주세요. 프로젝트 갤러리와 기술 스택 섹션을 포함해주세요.' },
      { id: 2, text: '다크 테마를 사용하고, 프로젝트 섹션과 연락처 정보를 포함한 현대적인 포트폴리오를 만들어주세요.' },
      { id: 3, text: '반응형 디자인으로 모바일에서도 잘 보이도록 하고, 애니메이션 효과를 추가해주세요.' },
      { id: 4, text: '기업 소개 사이트를 만들어주세요. 회사 소개, 서비스, 팀 소개, 연락처 섹션을 포함해주세요.' },
      { id: 5, text: '이커머스 상품 목록 페이지를 만들어주세요. 상품 카드, 필터링, 장바구니 기능을 포함해주세요.' },
      { id: 6, text: '블로그 메인 페이지를 만들어주세요. 최신 글 목록, 카테고리, 검색 기능을 포함해주세요.' }
    ])

    const canProceed = computed(() => {
      switch (currentStep.value) {
        case 1:
          return selectedSiteType.value !== null
        case 2:
          return aiPrompt.value.trim().length > 0
        case 3:
          return siteInfo.value.title.trim().length > 0 && siteInfo.value.description.trim().length > 0
        default:
          return true
      }
    })

    const selectSiteType = (typeId) => {
      selectedSiteType.value = typeId
    }

    const useExample = (text) => {
      aiPrompt.value = text
    }

    const nextStep = async () => {
      if (currentStep.value === 3) {
        // 마지막 단계에서 AI 사이트 생성
        await generateSite()
      } else if (currentStep.value < 4) {
        currentStep.value++
      }
    }

    const previousStep = () => {
      if (currentStep.value > 1) {
        currentStep.value--
      }
    }

    // 기본 HTML 생성 함수
    const generateDefaultHTML = (title) => {
      return `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }
        
        .header {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            padding: 1rem 0;
            position: fixed;
            top: 0;
            width: 100%;
            z-index: 1000;
        }
        
        .nav {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 2rem;
        }
        
        .logo {
            color: white;
            font-size: 1.5rem;
            font-weight: bold;
        }
        
        .nav-links {
            display: flex;
            gap: 2rem;
        }
        
        .nav-links a {
            color: white;
            text-decoration: none;
            transition: opacity 0.3s ease;
        }
        
        .nav-links a:hover {
            opacity: 0.8;
        }
        
        .hero {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            text-align: center;
            padding: 2rem;
        }
        
        .hero-content {
            max-width: 800px;
            color: white;
        }
        
        h1 {
            font-size: clamp(2.5rem, 5vw, 4rem);
            margin-bottom: 1.5rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            animation: fadeInUp 1s ease-out;
        }
        
        .subtitle {
            font-size: clamp(1.1rem, 2.5vw, 1.5rem);
            margin-bottom: 2rem;
            opacity: 0.9;
            animation: fadeInUp 1s ease-out 0.2s both;
        }
        
        .cta-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
            animation: fadeInUp 1s ease-out 0.4s both;
        }
        
        .btn {
            display: inline-block;
            padding: 12px 24px;
            background: rgba(255,255,255,0.2);
            color: white;
            text-decoration: none;
            border-radius: 25px;
            border: 2px solid rgba(255,255,255,0.3);
            transition: all 0.3s ease;
            font-weight: 500;
        }
        
        .btn:hover {
            background: rgba(255,255,255,0.3);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        .btn-primary {
            background: rgba(255,255,255,0.9);
            color: #333;
        }
        
        .btn-primary:hover {
            background: white;
        }
        
        .features {
            padding: 4rem 2rem;
            background: white;
        }
        
        .features-container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .features h2 {
            text-align: center;
            font-size: 2.5rem;
            margin-bottom: 3rem;
            color: #333;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }
        
        .feature-card {
            background: #f8f9fa;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            transition: transform 0.3s ease;
        }
        
        .feature-card:hover {
            transform: translateY(-5px);
        }
        
        .feature-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
            color: #667eea;
        }
        
        .feature-card h3 {
            margin-bottom: 1rem;
            color: #333;
        }
        
        .feature-card p {
            color: #666;
        }
        
        .footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 2rem;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @media (max-width: 768px) {
            .nav {
                padding: 0 1rem;
            }
            
            .nav-links {
                gap: 1rem;
            }
            
            .hero {
                padding: 1rem;
            }
            
            .cta-buttons {
                flex-direction: column;
                align-items: center;
            }
            
            .features {
                padding: 2rem 1rem;
            }
        }
    </style>
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="logo">${title}</div>
            <div class="nav-links">
                <a href="#home">홈</a>
                <a href="#features">기능</a>
                <a href="#contact">연락처</a>
            </div>
        </nav>
    </header>
    
    <main>
        <section id="home" class="hero">
            <div class="hero-content">
                <h1>${title}</h1>
                <p class="subtitle">AI로 생성된 현대적인 웹사이트입니다. 편집 페이지에서 더 많은 기능을 추가해보세요!</p>
                <div class="cta-buttons">
                    <a href="#features" class="btn btn-primary">자세히 보기</a>
                    <a href="#" class="btn">시작하기</a>
                </div>
            </div>
        </section>
        
        <section id="features" class="features">
            <div class="features-container">
                <h2>주요 기능</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">🚀</div>
                        <h3>빠른 로딩</h3>
                        <p>최적화된 코드로 빠른 페이지 로딩을 제공합니다.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">📱</div>
                        <h3>반응형 디자인</h3>
                        <p>모든 디바이스에서 완벽하게 작동하는 반응형 디자인입니다.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🎨</div>
                        <h3>현대적인 UI</h3>
                        <p>사용자 친화적이고 아름다운 인터페이스를 제공합니다.</p>
                    </div>
                </div>
            </div>
        </section>
    </main>
    
    <footer class="footer">
        <p>&copy; 2024 ${title}. AI로 생성된 웹사이트입니다.</p>
    </footer>
</body>
</html>`
    }

    const previewSite = () => {
      if (createdProjectId.value) {
        // 생성된 프로젝트의 편집 페이지로 이동
        router.push(`/editor/${createdProjectId.value}`)
      } else {
        // 프로젝트가 생성되지 않은 경우 프로젝트 목록으로 이동
        router.push('/projects')
      }
    }

    

    // AI 사이트 생성 함수
    const generateSite = async () => {
      if (!aiPrompt.value.trim()) {
        $q.notify({
          type: 'warning',
          message: 'AI 프롬프트를 입력해주세요.',
          position: 'top'
        })
        return
      }

      loading.value = true
      
      try {
        // 사이트 타입과 정보를 포함한 전체 프롬프트 생성
        const fullPrompt = `사이트 타입: ${selectedSiteType.value || 'basic'}
제목: ${siteInfo.value.title}
설명: ${siteInfo.value.description}
연락처: ${siteInfo.value.contactEmail}

사용자 요청: ${aiPrompt.value}

위 정보를 바탕으로 완전한 HTML 웹사이트를 생성해주세요. CSS와 JavaScript도 포함하여 현대적이고 반응형인 사이트를 만들어주세요.`

        console.log('AI 생성 시작:', fullPrompt)
        
        const response = await aiApi.generate({ 
          prompt: fullPrompt, 
          model: 'gemini' 
        })
        
        console.log('AI 생성 응답:', response)
        
        let htmlToSave = ''
        let isAIGenerated = false
        
        if (response.success && response.content && response.content.trim()) {
          // AI가 성공적으로 코드를 생성한 경우
          htmlToSave = response.content
          isAIGenerated = true
          console.log('AI가 HTML 코드를 성공적으로 생성했습니다.')
        } else {
          // AI 응답이 실패하거나 content가 없는 경우
          console.warn('AI 응답 실패 또는 content 없음, 기본 HTML 생성:', response.message)
          htmlToSave = generateDefaultHTML(siteInfo.value.title || 'AI 생성 사이트')
          isAIGenerated = false
        }
        
        // 프로젝트 생성
        try {
          const project = await projectStore.createProject({
            name: siteInfo.value.title || 'AI 생성 사이트',
            description: siteInfo.value.description || aiPrompt.value,
            type: selectedSiteType.value || 'basic' // 빈 값일 때 기본값 설정
          })
          
          if (project?.id) {
            createdProjectId.value = project.id
            
            // 프로젝트에 HTML 코드 저장
            try {
              await projectStore.saveCode(project.id, htmlToSave)
              console.log('HTML 코드가 프로젝트에 저장되었습니다.')
            } catch (error) {
              console.warn('HTML 코드 저장 실패:', error)
              // 저장 실패해도 프로젝트 생성은 성공으로 처리
            }
            
            // 성공 알림
            if (isAIGenerated) {
              $q.notify({
                type: 'positive',
                message: 'AI 사이트 생성이 완료되었습니다!',
                position: 'top'
              })
            } else {
              $q.notify({
                type: 'warning',
                message: 'AI 생성에 실패했지만 기본 사이트가 생성되었습니다. 편집 페이지에서 더 많은 기능을 추가해보세요!',
                position: 'top'
              })
            }
            
            // 생성 완료 단계로 이동
            currentStep.value = 4
          } else {
            throw new Error('프로젝트 생성에 실패했습니다.')
          }
        } catch (error) {
          console.error('프로젝트 생성 오류:', error)
          throw new Error(`프로젝트 생성에 실패했습니다: ${error.message}`)
        }
        
      } catch (error) {
        console.error('AI 사이트 생성 오류:', error)
        
        // 더 구체적인 에러 메시지 제공
        let errorMessage = 'AI 사이트 생성에 실패했습니다.'
        if (error.response?.data?.message) {
          errorMessage += ` (${error.response.data.message})`
        } else if (error.message) {
          errorMessage += ` (${error.message})`
        }
        
        $q.notify({
          type: 'negative',
          message: errorMessage,
          position: 'top',
          timeout: 5000
        })
      } finally {
        loading.value = false
      }
    }

    return {
      currentStep,
      selectedSiteType,
      aiPrompt,
      siteInfo,
      siteTypes,
      promptExamples,
      canProceed,
      loading,
      createdProjectId,
      selectSiteType,
      useExample,
      nextStep,
      previousStep,
      previewSite,
      generateSite,
      generateDefaultHTML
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

.create-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px;
}

.page-header {
  flex-direction: column;
  text-align: center;
  //background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  margin-bottom: 20px;
  padding: 20px 30px;
}

.page-title {
  font-size: 40px;
  font-weight: 700;
  margin: 0;
}

.page-subtitle {
  font-size: 16px;
  opacity: 0.8;
  margin: 0;
}

.content-container {
  margin-bottom: 30px;

  // 모바일에서 보기 좋게 마진 추가
  @media (max-width: 768px) {
    padding: 20px 16px;
    margin: 0 12px;
  }
  
  @media (max-width: 480px) {
    padding: 16px 12px;
    margin: 0 8px;
  }
}

.step-content {
  background: rgb(119, 172, 241, 0.5);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  text-align: center;
  
  // 모바일에서 보기 좋게 마진 추가
  @media (max-width: 768px) {
    padding: 20px 16px;
    margin: 0 12px;
  }
  
  @media (max-width: 480px) {
    padding: 16px 12px;
    margin: 0 8px;
  }
}

.step-title {
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 30px 0;
  // 모바일에서 보기 좋게 폰트 크기 조정
  @media (max-width: 768px) {
    font-size: 24px;
  }
  
  @media (max-width: 480px) {
    font-size: 20px;
  }
}

.site-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.type-icon{
  color:rgb(4, 0, 154, 0.7);
}
.site-type-card {
  background: white;
  border: 2px solid #e1e8ed;
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgb(4, 0, 154,0.7);
    transform: translateY(-2px);
  }

  &.selected {
    border-color: rgb(4, 0, 154,0.1);
    background: rgb(4, 0, 154, 0.5);
    color: white;

    h3, p {
      color: white;
    }
    .type-icon{
      color:white;
    }

  }

  h3 {
    font-size: 20px;
    font-weight: 600;
    color: #2c3e50;
    margin: 16px 0 8px 0;
  }

  p {
    font-size: 14px;
    color: #7f8c8d;
    margin: 0;
  }
}

.prompt-section {
  max-width: 600px;
  margin: 0 auto;
}

.prompt-textarea {
  margin-bottom: 30px;

  .q-field__control {
    border-radius: 12px;
  }
}

.prompt-examples {
  text-align: left;

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #394653;
    margin: 0 0 16px 0;
  }
}

.examples-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.example-item {
  padding: 12px;
  background: #f8f9fa;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;

  &:hover {
    background: #667eea;
    color: white;
  }
}

.site-info-form {
  max-width: 500px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-input {
  .q-field__control {
    border-radius: 12px;
  }
}

.completion-section {
  h2 {
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
    margin: 24px 0 16px 0;
  }

  p {
    font-size: 16px;
    color: #7f8c8d;
    margin: 0 0 32px 0;
  }
}

.goto-edit-btn{
  background: rgb(4, 0, 154, 0.7);
  color:#fff;
}

.completion-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.navigation-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 20px 30px;

  // 첫 번째 단계에서 다음 버튼만 있을 때 오른쪽 정렬
  &.single-button {
    justify-content: flex-end;
  }
}

.prev-next-btn{
  background-color: rgb(119, 172, 241);
  color:rgb(255, 255, 255);

  &.ai-generate-btn {
    background-color: rgb(4, 0, 154);
    color: rgb(255, 255, 255);
  }
}

// 다크모드 스타일
.body--dark {
 

  .page-title {
    color: #ecf0f1;
  }

  .page-subtitle {
    color: rgba(236, 240, 241, 0.8);
  }

  .step-content {
    background: rgba(45, 45, 45, 0.8);
    color: #ecf0f1;
  }

  .step-title {
    color: #cfcfcf;
  }

  .site-type-card {
    background: rgba(60, 60, 60, 0.9);
    border-color: rgba(255, 255, 255, 0.2);
    color: #ecf0f1;

    &:hover {
      border-color: rgba(119, 172, 241, 0.5);
      background: rgba(70, 70, 70, 0.9);
    }

    &.selected {
      background: rgba(119, 172, 241, 0.8);
      border-color: #77ACF1;
    }

    h3 {
      color: #ecf0f1;
    }

    p {
      color: rgba(236, 240, 241, 0.7);
    }

    .type-icon {
      color: #77ACF1;
    }

    &.selected .type-icon {
      color: white;
    }
  }

  .prompt-examples h3 {
    color: #ecf0f1;
  }

  .example-item {
    background: rgba(60, 60, 60, 0.8);
    color: #ecf0f1;
    border: 1px solid rgba(255, 255, 255, 0.1);

    &:hover {
      background: rgba(119, 172, 241, 0.8);
      color: white;
      border-color: #77ACF1;
    }
  }

  .completion-section {
    h2 {
      color: #ecf0f1;
    }

    p {
      color: rgba(236, 240, 241, 0.8);
    }
  }

  // Quasar 컴포넌트 다크모드 스타일
  .q-field {
    .q-field__control {
      background: rgba(60, 60, 60, 0.8);
      color: #ecf0f1;
    }

    .q-field__label {
      color: rgba(236, 240, 241, 0.7);
    }

    .q-field__native {
      color: #ecf0f1;
    }

    &.q-field--focused .q-field__control {
      border-color: #77ACF1;
    }
  }

  .q-input .q-field__control::before {
    border-color: rgba(255, 255, 255, 0.3);
  }

  .q-input.q-field--focused .q-field__control::before {
    border-color: #77ACF1;
  }

  
  .prev-next-btn{
    &.ai-generate-btn {
      background-color: rgb(4, 0, 154,0.7);
      color: white;
      font-weight: 700;
      border: 2px solid  rgb(200,200,200,0.5);
      
    }
  }
}

@media (max-width: 768px) {
  .create-page {
    padding: 15px;
  }

  .step-content {
    padding: 20px;
  }

  .site-types-grid {
    grid-template-columns: 1fr;
  }

  .completion-actions {
    flex-direction: column;
  }

  .navigation-actions {
    flex-direction: column;
    gap: 16px;
  }
}

@media (max-width: 480px){
  .navigation-actions{
    display: flex;
    flex-direction: row;
  }
  .example-item{
    font-size: 12px;
  }
  .goto-edit-btn{
    background: rgb(88, 85, 181);
  }
  .page-title{
    font-size: 30px;
  }
  .page-subtitle{
    font-size: 15px;
  }
  .completion-section{
    h2{
      font-size: 20px;
    }
    p{
      font-size: 12px !important;
    }
  }
}

// 아이콘 반응형 스타일
.q-icon {
  // 기본 아이콘 크기
  font-size: 24px;
  
  // 태블릿에서 아이콘 크기 조정
  @media (max-width: 768px) {
    font-size: 110px;
  }
  
  // 모바일에서 아이콘 크기 조정
  @media (max-width: 480px) {
    font-size: 90px;
  }
}

// 큰 아이콘들 (제목 옆 등)
.title-icon {
  font-size: 32px;
  
  @media (max-width: 768px) {
    font-size: 28px;
  }
  
  @media (max-width: 480px) {
    font-size: 24px;
  }
}

// 작은 아이콘들 (버튼 내부 등)
.small-icon {
  font-size: 18px;
  
  @media (max-width: 768px) {
    font-size: 16px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
  }
}
</style>


