<template>
  <q-page class="edit-page">
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h1>AI 사이트 편집기</h1>
          <p v-if="projectData">프로젝트 이름: {{ projectData.name }}</p>
          <p v-else>AI를 활용해 사이트를 편집하고 실시간으로 확인하세요</p>
        </div>
      </div>
    </div>

    <div class="edit-content">
      <!-- AI 프롬프트 섹션 -->
      <q-card class="prompt-card">
        <q-card-section>
          <div class="prompt-header">
            <h3><q-icon name="auto_awesome" class="q-mr-sm"/>AI 편집 프롬프트</h3>
            <q-chip 
              :color="aiStatus.available ? 'positive' : 'negative'" 
              text-color="white" 
              size="sm"
            >
              {{ aiStatus.available ? 'AI 준비완료' : 'AI 연결안됨' }}
            </q-chip>
          </div>
          
          <div class="prompt-controls row q-col-gutter-md">
            <div class="col-12 col-md-8">
                <q-input
                  v-model="prompt"
                  type="textarea"
                  label="편집 요청사항을 입력하세요"
                  placeholder="예: 현재 헤더 색상을 파란색으로 변경하고, 버튼을 더 크게 만들어주세요"
                  outlined
                  autogrow
                  rows="3"
                  :disable="loading"
                  class="prompt-input"
                />
                
              <!-- 프롬프트 예시 -->
              <div class="prompt-examples q-mt-sm">
                <div class="examples-label">빠른 편집 예시:</div>
                <div class="examples-chips">
                  <q-chip 
                    v-for="example in promptExamples" 
                    :key="example.id"
                    clickable 
                    @click="useExample(example.text)"
                    size="sm"
                    class="q-ma-xs"
                  >
                    {{ example.text }}
                  </q-chip>
                </div>
              </div>
            </div>
            
            <div class="col-12 col-md-4">
              <div class="control-section">
                <!-- AI 모델 선택 -->
                <q-select
                  v-model="selectedModel"
                  :options="modelOptions"
                  label="AI 모델"
                  outlined
                  :disable="loading"
                  class="q-mb-md"
                />
                
                <!-- 실행 버튼들 -->
                <div class="action-buttons">
                  <q-btn
                    icon="auto_awesome"
                    label="AI로 편집"
                    :loading="loading"
                    :disable="!prompt.trim() || !aiStatus.available"
                    @click="onAiEdit"
                    class="full-width ai-edit-btn"
                  />
                  
                  <q-btn
                    outline
                    icon="info"
                    label="AI 상태 확인"
                    :loading="statusLoading"
                    @click="checkAiStatus"
                    class="full-width ai-status-btn"
                  />
                </div>
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <!-- 편집 영역 -->
      <div class="editor-layout row q-col-gutter-lg">
        <!-- 코드 편집기 -->
        <div class="col-12 col-lg-6">
          <q-card class="editor-card">
            <q-card-section class="editor-header">
              <div class="row items-center justify-between header-text">
                <h4><q-icon name="code" class="q-mr-sm"/>HTML 코드</h4>
                <div class="editor-actions">
                  <q-btn
                    flat
                    round
                    icon="refresh"
                    size="sm"
                    :loading="loading"
                    @click="loadCurrentCode"
                    class="q-mr-xs"
                  >
                    <q-tooltip>코드 새로고침</q-tooltip>
                  </q-btn>
                  <q-btn
                    flat
                    round
                    icon="save"
                    size="sm"
                    :loading="loading"
                    @click="saveCode"
                    class="q-mr-xs"
                  >
                    <q-tooltip>코드 저장</q-tooltip>
                  </q-btn>
                  <q-btn
                    flat
                    round
                    icon="restore"
                    size="sm"
                    :loading="loading"
                    @click="resetCode"
                  >
                    <q-tooltip>초기화</q-tooltip>
                  </q-btn>
                </div>
              </div>
            </q-card-section>
            
            <q-card-section class="editor-content">
              <CodeEditor v-model="htmlCode" @save="saveCode" class="htmlCode-section"/>
            </q-card-section>
          </q-card>
        </div>

        <!-- 미리보기 -->
        <div class="col-12 col-lg-6">
          <q-card class="preview-card">
            <q-card-section class="preview-header">
              <div class="row items-center justify-between header-text">
                <h4><q-icon name="visibility" class="q-mr-sm"/>실시간 미리보기</h4>
                <div class="preview-actions">
                  <q-btn
                    flat
                    round
                    icon="refresh"
                    size="sm"
                    :loading="loading"
                    @click="refreshPreview"
                    class="q-mr-xs"
                  >
                    <q-tooltip>미리보기 새로고침</q-tooltip>
                  </q-btn>
                    <q-btn
                      flat
                      round
                      icon="open_in_new"
                      size="sm"
                      @click="openInNewWindow"
                    >
                    <q-tooltip>새 창에서 보기</q-tooltip>
                    </q-btn>
                </div>
              </div>
            </q-card-section>
            
            <q-card-section class="preview-content">
              <div class="preview-container">
                <iframe 
                  :src="previewUrl" 
                  :key="previewKey"
                  class="preview-frame"
                  @load="onPreviewLoad"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin"
                ></iframe>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- 편집 히스토리 -->
      <q-card class="history-card" v-if="editHistory.length > 0">
        <q-card-section>
          <h4><q-icon name="history" class="q-mr-sm"/>편집 히스토리</h4>
          <q-timeline color="primary">
            <q-timeline-entry 
              v-for="(entry, index) in editHistory" 
              :key="index"
              :title="entry.action"
              :subtitle="entry.timestamp"
              icon="auto_awesome"
            >
              <div class="history-content">
                <div class="history-prompt">프롬프트: "{{ entry.prompt }}"</div>
                <div class="history-status" :class="entry.success ? 'text-positive' : 'text-negative'">
                  {{ entry.success ? '성공' : '실패' }}
                </div>
              </div>
            </q-timeline-entry>
          </q-timeline>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref, onMounted, computed, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useRoute } from 'vue-router'
import { aiApi } from 'src/services/aiApi'
import { codingApi } from 'src/services/codingApi'
import CodeEditor from '@/components/CodeEditor.vue'
import { useProjectStore } from '@/stores/project'

export default defineComponent({
  name: 'EditPage',
  components: { CodeEditor },
  setup() {
    const $q = useQuasar()
    const route = useRoute()
    const project = useProjectStore()
    
    // 프로젝트 ID 가져오기
    const projectId = route.params.id
    
    // 반응형 데이터
    const prompt = ref('')
    const selectedModel = ref('gemini')
    const htmlCode = ref('')
    const loading = ref(false)
    const statusLoading = ref(false)
    const previewKey = ref(0)
    const editHistory = ref([])
    const projectData = ref(null)
    const isLoadingProject = ref(false)
    const saving = ref(false) // 프로젝트 저장 상태
    
    // 프로젝트 데이터 로드
    const loadProject = async () => {
      if (!projectId) {
        notify({
          type: 'warning',
          message: '프로젝트 ID가 없습니다.'
        })
        return
      }
      
      try {
        isLoadingProject.value = true
        const response = await project.fetchProject(projectId)
        if (response && project.currentProject) {
          projectData.value = project.currentProject
          // 프로젝트의 HTML 코드 로드
          const codeResponse = await project.loadCode(projectId)
          if (codeResponse && codeResponse.trim()) {
            htmlCode.value = codeResponse
          } else {
            // HTML 코드가 없으면 기본 템플릿 사용
            htmlCode.value = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.currentProject.name || '새 프로젝트'}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; }
        h1 { color: #333; }
        p { color: #666; line-height: 1.6; }
    </style>
</head>
<body>
    <div class="container">
        <h1>${project.currentProject.name || '새 프로젝트'}</h1>
        <p>프로젝트 설명: ${project.currentProject.description || '설명이 없습니다.'}</p>
        <p>프로젝트 타입: ${project.currentProject.type || '웹사이트'}</p>
        <p>여기에 내용을 추가하세요...</p>
    </div>
</body>
</html>`
          }
          
          notify({
            type: 'positive',
            message: `프로젝트 "${project.currentProject.name}"을 로드했습니다.`
          })
        } else {
          throw new Error('프로젝트를 찾을 수 없습니다.')
        }
      } catch (error) {
        console.error('프로젝트 로드 실패:', error)
        notify({
          type: 'negative',
          message: `프로젝트를 로드하는데 실패했습니다: ${error.message}`
        })
        // 에러 시 기본 HTML 제공
        htmlCode.value = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>프로젝트 로드 실패</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f8f9fa; }
        .container { max-width: 1200px; margin: 0 auto; text-align: center; }
        h1 { color: #dc3545; }
        p { color: #6c757d; line-height: 1.6; }
        .error-box { background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    </style>
</head>
<body>
    <div class="container">
        <div class="error-box">
            <h1>⚠️ 프로젝트 로드 실패</h1>
            <p>프로젝트 ID: ${projectId}</p>
            <p>프로젝트를 로드하는데 실패했습니다. 새로운 HTML 코드를 작성해보세요.</p>
            <p><strong>에러:</strong> ${error.message}</p>
        </div>
    </div>
</body>
</html>`
      } finally {
        isLoadingProject.value = false
      }
    }
    
    // 컴포넌트 마운트 시 프로젝트 로드
    onMounted(() => {
      loadProject()
    })
    
    // 디버깅을 위한 코드 상태 모니터링 (성능 최적화)
    watch(htmlCode, (newVal, oldVal) => {
      // 개발 모드에서만 로그 출력
      if (process.env.NODE_ENV === 'development') {
        console.log('htmlCode 변경됨:', {
          이전: oldVal?.length || 0,
          현재: newVal?.length || 0,
          변경사항: newVal !== oldVal
        })
      }
    })
    
    // AI 상태
    const aiStatus = ref({
      available: false,
      models: {}
    })
    
    // 모델 옵션
    const modelOptions = [
      { label: 'Google Gemini', value: 'gemini' },
      { label: 'OpenAI GPT', value: 'gpt' }
    ]
    
         // 프롬프트 예시
      const promptExamples = ref([
        { id: 1, text: '현재 헤더 색상을 파란색으로 변경해주세요' },
        { id: 2, text: '버튼을 더 크고 둥글게 만들어주세요' },
        { id: 3, text: '현재 사이트를 다크 테마로 전환해주세요' },
        { id: 4, text: '현재 요소들에 애니메이션 효과를 추가해주세요' },
        { id: 5, text: '현재 사이트를 모바일 반응형으로 개선해주세요' },
        { id: 6, text: '현재 사이트에 새로운 섹션을 추가해주세요' }
      ])
    
    // 미리보기 URL (실시간 업데이트)
    const previewUrl = computed(() => {
      if (!htmlCode.value.trim()) {
        return 'data:text/html;charset=utf-8,<html><body><p style="text-align: center; color: #666; font-family: Arial; padding: 50px;">HTML 코드를 입력하거나 AI로 생성해보세요!</p></body></html>'
      }
      
      // 실시간 미리보기를 위해 매번 새로운 URL 생성
      return 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlCode.value)
    })
    
    // 알림 함수
    const notify = (opts) => $q.notify({ 
      position: 'top', 
      timeout: 3000, 
      ...opts 
    })
    
    // 현재 시간 포맷팅
    const formatTimestamp = () => {
      return new Date().toLocaleString('ko-KR')
    }
    
    // AI 상태 확인
    const checkAiStatus = async () => {
      statusLoading.value = true
      try {
        const res = await aiApi.getStatus()
        aiStatus.value = {
          available: !!(res.models?.gemini?.available || res.models?.gpt?.available),
          models: res.models || {}
        }
        const geminiStatus = res.models?.gemini?.available ? '사용 가능' : '사용 불가'
        const gptStatus = res.models?.gpt?.available ? '사용 가능' : '사용 불가'
        notify({ type: 'info', message: `AI 상태 - Gemini: ${geminiStatus}, GPT: ${gptStatus}` })
      } catch (e) {
        aiStatus.value.available = false
        notify({ type: 'negative', message: e.response?.data?.message || 'AI 상태 확인 실패' })
      } finally {
        statusLoading.value = false
      }
    }
    
    // 현재 코드 로드 (성능 최적화)
    const loadCurrentCode = async () => {
      loading.value = true
      try {
        const projectId = route.params.id
        console.log('EditPage - loadCurrentCode 호출, projectId:', projectId)
        
        const content = await project.loadCode(projectId)
        console.log('EditPage - 로드된 코드 길이:', content?.length)
        
        // 코드가 있는 경우에만 설정
        if (content && content.trim()) {
          htmlCode.value = content
          console.log('코드 로드 성공:', content.length, '글자')
        } else {
          htmlCode.value = ''
          console.log('저장된 코드가 없음')
          notify({ type: 'warning', message: '저장된 코드가 없습니다. 새로 코드를 작성하거나 AI로 생성해보세요!' })
        }
      } catch (error) {
        console.error('EditPage - 코드 로드 오류:', error)
        console.error('에러 상세:', error.response?.data)
        htmlCode.value = ''
        notify({ type: 'negative', message: '저장된 코드를 불러올 수 없습니다.' })
      } finally {
        loading.value = false
      }
    }
    
    // 코드 저장
    const saveCode = async () => {
      if (!htmlCode.value.trim()) {
        notify({
          type: 'warning',
          message: '저장할 코드가 없습니다.'
        })
        return
      }
      
      loading.value = true
      try {
        const projectId = route.params.id
        console.log('코드 저장 시작, projectId:', projectId, 'code length:', htmlCode.value.length)
        
        const response = await project.saveCode(projectId, htmlCode.value)
        console.log('코드 저장 완료:', response)
        
        notify({
          type: 'positive',
          message: response?.message || '코드가 성공적으로 저장되었습니다!'
        })
        
        // 미리보기는 자동으로 실시간 업데이트됨 (previewUrl computed 때문에)
        console.log('실시간 미리보기 업데이트됨')
        
        // 히스토리 추가
        editHistory.value.unshift({
          action: '코드 저장',
          prompt: '수동 저장',
          timestamp: formatTimestamp(),
          success: true
        })
      } catch (error) {
        console.error('코드 저장 오류:', error)
        notify({
          type: 'negative',
          message: `코드 저장 실패: ${error.response?.data?.message || error.message}`
        })
      } finally {
        loading.value = false
      }
    }
    
    // 코드 초기화
    const resetCode = async () => {
      console.log('resetCode 함수 호출됨')
      
      const confirmed = confirm('정말로 모든 코드를 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.')
      
      if (!confirmed) {
        console.log('초기화 취소됨')
        return
      }
      
      console.log('사용자가 초기화 확인함')
      
      loading.value = true
      try {
        console.log('코드 초기화 시작 - API 호출 전')
        const response = await codingApi.reset()
        console.log('코드 초기화 API 응답:', response)
        
        // 화면의 코드를 빈 문자열로 설정
        console.log('HTML 코드 초기화 전:', htmlCode.value.length, '글자')
        htmlCode.value = ''
        console.log('HTML 코드 초기화 후:', htmlCode.value.length, '글자')
        
        notify({
          type: 'positive',
          message: response.message || '코드가 초기화되었습니다.'
        })
        
        // 서버에서 현재 코드 상태를 다시 로드
        console.log('서버에서 코드 다시 로드 시작')
        await loadCurrentCode()
        console.log('서버에서 코드 다시 로드 완료')
        
        // 미리보기 새로고침
        console.log('미리보기 새로고침 시작')
        refreshPreview()
        console.log('미리보기 새로고침 완료')
        
        // 히스토리 추가
        editHistory.value.unshift({
          action: '코드 초기화',
          prompt: '초기화',
          timestamp: formatTimestamp(),
          success: true
        })
        console.log('초기화 작업 완전 완료')
      } catch (error) {
        console.error('코드 초기화 오류:', error)
        console.error('오류 세부사항:', error.response?.data)
        notify({
          type: 'negative',
          message: `코드 초기화 실패: ${error.response?.data?.message || error.message}`
        })
      } finally {
        loading.value = false
      }
    }
    
         // AI로 편집 (성능 최적화)
      const onAiEdit = async () => {
        if (!prompt.value.trim()) {
          notify({ type: 'warning', message: '편집 요청사항을 입력해주세요.' })
          return
        }
        if (!aiStatus.value.available) {
          notify({ type: 'negative', message: 'AI 서비스가 연결되지 않았습니다. AI 상태를 확인해주세요.' })
          return
        }
        
        // 중복 요청 방지
        if (loading.value) return
        
        loading.value = true
        const currentPrompt = prompt.value
        const currentCode = htmlCode.value
        
        try {
          // 현재 코드와 편집 요청사항을 함께 전송
          const enhancedPrompt = `현재 HTML 코드:\n\`\`\`html\n${currentCode}\n\`\`\`\n\n편집 요청사항: ${currentPrompt}\n\n위 코드를 기반으로 요청사항에 맞게 수정해주세요.`
          
          console.log('AI 편집 요청:', {
            원본_프롬프트: currentPrompt,
            현재_코드_길이: currentCode.length,
            향상된_프롬프트_길이: enhancedPrompt.length
          })
          
          const response = await aiApi.generate({ 
            prompt: enhancedPrompt, 
            model: selectedModel.value 
          })
          
          if (response.success && response.content) {
            htmlCode.value = response.content
            refreshPreview()
            notify({ type: 'positive', message: response.message || 'AI 편집이 완료되었습니다!' })
            editHistory.value.unshift({ action: 'AI 편집', prompt: currentPrompt, timestamp: formatTimestamp(), success: true })
            prompt.value = ''
          } else {
            throw new Error(response.message || 'AI 코드 생성에 실패했습니다.')
          }
        } catch (e) {
          notify({ type: 'negative', message: e.response?.data?.message || e.message })
          editHistory.value.unshift({ action: 'AI 편집 (실패)', prompt: currentPrompt, timestamp: formatTimestamp(), success: false })
        } finally {
          loading.value = false
        }
      }
    
    // 프롬프트 예시 사용
    const useExample = (exampleText) => {
      prompt.value = exampleText
    }
    
    // 미리보기 새로고침
    const refreshPreview = () => {
      // 불필요한 새로고침 방지
      if (htmlCode.value.trim()) {
        previewKey.value += 1
      }
    }
    
         // 새 창에서 열기
      const openInNewWindow = () => {
        if (htmlCode.value.trim()) {
          const newWindow = window.open('', '_blank')
          newWindow.document.write(htmlCode.value)
          newWindow.document.close()
        } else {
          notify({
            type: 'warning',
            message: '표시할 HTML 코드가 없습니다.'
          })
        }
      }
      
     // 미리보기 로드 완료
     const onPreviewLoad = () => {
       console.log('미리보기 로드 완료')
       // 미리보기 로드 후 상태 확인
       if (htmlCode.value && htmlCode.value.trim()) {
         console.log('미리보기에 표시된 코드 길이:', htmlCode.value.length)
       }
     }
    
    // 컴포넌트 마운트 시 초기화 (성능 최적화)
    onMounted(async () => {
      try {
        const projectId = route.params.id
        if (projectId) {
          project.setCurrentProject(projectId)
        }
        
        // 병렬로 실행하여 성능 향상
        await Promise.all([
          checkAiStatus(),
          loadCurrentCode()
        ])
        
        console.log('EditPage 초기화 완료')
      } catch (error) {
        console.error('EditPage 초기화 오류:', error)
      }
    })

    // 프로젝트 저장 함수
    const saveProject = async () => {
      if (!projectData.value) {
        notify({ type: 'warning', message: '저장할 프로젝트 정보가 없습니다.' })
        return
      }

      saving.value = true
      try {
        // HTML 코드 저장
        await project.saveCode(projectId, htmlCode.value)
        
        // 프로젝트 정보 업데이트
        const updatedProject = {
          ...projectData.value,
          updatedAt: new Date().toISOString()
        }
        
        const response = await project.updateProject(projectId, updatedProject)
        
        notify({ 
          type: 'positive', 
          message: '프로젝트가 성공적으로 저장되었습니다!' 
        })
        
        // 프로젝트 데이터 업데이트
        if (response) {
          projectData.value = response
        }
        
      } catch (error) {
        console.error('프로젝트 저장 오류:', error)
        notify({ 
          type: 'negative', 
          message: `프로젝트 저장 실패: ${error.response?.data?.message || error.message}` 
        })
      } finally {
        saving.value = false
      }
    }
    
    return {
      // 데이터
      prompt,
      selectedModel,
      htmlCode,
      loading,
      statusLoading,
      previewKey,
      editHistory,
      aiStatus,
      modelOptions,
      promptExamples,
      previewUrl,
      projectData, // 프로젝트 데이터 반환
      saving, // 프로젝트 저장 상태 반환
      isLoadingProject, // 프로젝트 로딩 상태 반환
      
      // 메서드
      checkAiStatus,
      loadCurrentCode,
      saveCode,
      resetCode,
      onAiEdit,
      useExample,
      refreshPreview,
      openInNewWindow,
      onPreviewLoad,
      saveProject // 프로젝트 저장 메서드 반환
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

.edit-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px;
  margin-bottom:50px;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px 30px;
    color: rgb(50,50,50);

  h1 {
    font-size: 40px;
    font-weight: 700;
    margin: 0;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
    margin: 0;
  }
}

.page-header .header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.page-header .header-text {
  flex: 1;
}

.page-header .header-actions {
  display: flex;
  gap: 10px;
}

.save-btn {
  background-color: rgba(119, 172, 241) !important;
  color: #ffffff !important;
}

.refresh-btn {
  background-color: transparent;
  color: rgba(119, 172, 241) !important;
  border: 1px solid rgba(119, 172, 241) !important;
}

.edit-content {
  max-width: 1400px;
  margin: 0 auto;
}

// AI 프롬프트 카드
.prompt-card {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px); // 성능 최적화: blur 값 감소
  border-radius: 20px;
  margin-bottom: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  .prompt-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;

    h3 {
      font-size: 22px;
      font-weight: 700;
      color: #2c3e50;
      margin: 0;
      display: flex;
      align-items: center;
    }
  }

  .prompt-input {
    .q-field__control {
      border-radius: 12px;
    }
  }

  .prompt-examples {
    margin-top: 12px;

    .examples-label {
      font-size: 14px;
      color: #666;
      margin-bottom: 8px;
      font-weight: 500;
    }

    .examples-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
  }

  .control-section {
    .action-buttons {
      display:flex;
      gap:10px;
      .q-btn {
        border-radius: 12px;
        font-weight: 600;
      }
    }
  }
}

.q-ma-xs{
  background:rgb(119, 172, 241);
  color:#ffffff;
}

// 편집 레이아웃
.editor-layout {
  margin-bottom: 24px;
}

// 에디터 카드
.editor-card, .preview-card {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px); // 성능 최적화: blur 값 감소
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  height: fit-content;

  .editor-header, .preview-header {
    border-bottom: 1px solid #f0f0f0;
    padding-bottom: 16px;

    h4 {
      font-size: 18px;
      font-weight: 600;
      color: #2c3e50;
      margin: 0;
      display: flex;
      align-items: center;
    }

    .editor-actions, .preview-actions {
      display: flex;
      gap: 4px;
    }
  }

    .editor-content {
      padding-top: 0;
      height: 650px;
      overflow: hidden;
      
    .code-editor {
      height: 100%;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 13px;
      line-height: 1.4;
    }
  }

  .preview-content {
    padding: 0;

    .preview-container {
      height: 650px;
      border-radius: 0 0 16px 16px;
      overflow: hidden;
      background: #f5f5f5;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: rgb(119, 172, 241);
        z-index: 1;
      }
    }

         .preview-frame {
       width: 100%;
       height: 100%;
       border: none;
       background: white;
       // 성능 최적화
       will-change: auto;
       transform: translateZ(0); // GPU 가속
       // 추가 성능 최적화
       contain: layout style paint;
       isolation: isolate;
       // 추가 성능 최적화
       backface-visibility: hidden;
       perspective: 1000px;
       transform-style: preserve-3d;
     }
  }
}

.ai-edit-btn{
    color: #ffffff !important;
    background-color: rgba(119, 172, 241) !important;
}

.ai-status-btn{
    background-color: transparent;
    color: rgba(119, 172, 241) !important;
    border: 1px solid rgba(119, 172, 241) !important;
}
// 히스토리 카드
.history-card {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px); // 성능 최적화: blur 값 감소
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  h4 {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
    margin: 0 0 20px 0;
    display: flex;
    align-items: center;
  }

  .history-content {
    .history-prompt {
      font-size: 14px;
      color: #666;
      font-style: italic;
      margin-bottom: 4px;
    }

    .history-status {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
  }
}

// 반응형 디자인
@media (max-width: 1024px) {
  .editor-layout {
    .col-lg-6 {
      margin-bottom: 20px;
    }
  }

  .preview-content .preview-container {
    height: 400px;
  }
}

@media (max-width: 768px) {
  .edit-page {
    padding: 16px;
  }

  .page-header {
    margin-bottom: 20px;

    h1 {
      font-size: 28px;
    }
  }

  .page-header .header-content {
    flex-direction: column;
    gap: 10px;
  }

  .page-header .header-actions {
    width: 100%;
    justify-content: space-between;
  }

  .prompt-card .prompt-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .prompt-controls {
    .col-md-8, .col-md-4 {
      width: 100%;
    }
  }

  .preview-content .preview-container {
    height: 300px;
  }
}

@media (max-width: 480px){
  .preview-card{
    margin-top:-20px;
  }
}

// 애니메이션 (성능 최적화)
.editor-card, .preview-card, .prompt-card, .history-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease; // 필요한 속성만 애니메이션
  // 추가 성능 최적화
  will-change: transform, box-shadow;
  transform: translateZ(0); // GPU 가속
}

.q-btn {
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }
}

// 로딩 상태
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
}

.body--dark{
  .prompt-header {
    h3{
      color:white;
    }
  }

  .header-text{
    h4{
      color:white;
    }
  }
  
  .ai-edit-btn{
      color: #ffffff !important;
      background-color: rgba(119, 172, 241) !important;
  }

}
</style>
