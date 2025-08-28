<template>
  <div class="code-editor">
    <!-- 로딩 상태 -->
    <div v-if="!isReady" class="editor-loading">
      <q-spinner-dots size="50px" color="primary" />
      <p>코드 에디터 로딩 중...</p>
    </div>
    
    <!-- 에디터 컨테이너 -->
    <div v-show="isReady" ref="container" class="editor-container"></div>
    
    <!-- 상태 바 -->
    <div class="status-bar">
      <q-badge :color="dirty ? 'warning' : 'secondary'" text-color="white">
        {{ dirty ? '수정됨' : '저장됨' }}
      </q-badge>
      <span class="status-text">{{ statusText }}</span>
    </div>
  </div>
</template>

<script>
import { defineComponent, onMounted, onBeforeUnmount, ref, watch, nextTick, computed } from 'vue'

export default defineComponent({
  name: 'CodeEditor',
  props: {
    modelValue: { type: String, default: '' }
  },
  emits: ['update:modelValue', 'save'],
  setup(props, { emit }) {
    const container = ref(null)
    const isReady = ref(false)
    const dirty = ref(false)
    const editor = ref(null)
    const isApplyingExternal = ref(false)
    
    // 상태 텍스트
    const statusText = computed(() => {
      if (!isReady.value) return '로딩 중...'
      
      let status = ''
      if (dirty.value) {
        status += '저장되지 않은 변경사항이 있습니다'
      } else {
        status += '모든 변경사항이 저장되었습니다'
      }
      
      // 단축키 안내 추가
      status += ' | Ctrl+Z: 실행취소, Ctrl+S: 저장'
      
      return status
    })

    // 에디터 초기화
    const initEditor = async () => {
      try {
        console.log('CodeMirror 6 초기화 시작')
        
        // CodeMirror 모듈들을 동적으로 import
        const [
          { EditorView, keymap },
          { EditorState },
          { defaultKeymap, indentWithTab },
          { html },
          { oneDark },
          { history }
        ] = await Promise.all([
          import('@codemirror/view'),
          import('@codemirror/state'),
          import('@codemirror/commands'),
          import('@codemirror/lang-html'),
          import('@codemirror/theme-one-dark'),
          import('@codemirror/commands')
        ])

        console.log('CodeMirror 모듈 로드 완료')

        // 에디터 상태 생성
        const state = EditorState.create({
          doc: props.modelValue || '',
          extensions: [
            html(),
            oneDark,
            history(), // 실행 취소/다시 실행 기능 활성화
            keymap.of([
              indentWithTab,
              ...defaultKeymap,
              // 저장 단축키
              {
                key: 'Mod-s',
                run: () => {
                  dirty.value = false
                  emit('save')
                  return true
                }
              }
            ]),
            // 에디터 내용 변경 감지
            EditorView.updateListener.of((update) => {
              if (update.docChanged && !isApplyingExternal.value) {
                const newValue = update.state.doc.toString()
                if (newValue !== props.modelValue) {
                  dirty.value = true
                  emit('update:modelValue', newValue)
                }
              }
            })
          ]
        })

        // 에디터 뷰 생성
        editor.value = new EditorView({
          state,
          parent: container.value
        })

            // 에디터 내용 변경 감지는 extensions에서 처리

        isReady.value = true
        console.log('CodeMirror 6 초기화 완료')
        
      } catch (error) {
        console.error('CodeMirror 6 초기화 실패:', error)
        // 폴백: 간단한 textarea 사용
        fallbackToTextarea()
      }
    }

    // 폴백: textarea 사용
    const fallbackToTextarea = () => {
      console.log('폴백 textarea 에디터 사용')
      const textarea = document.createElement('textarea')
      textarea.className = 'fallback-editor'
      textarea.value = props.modelValue || ''
      textarea.style.cssText = `
        width: 100%;
        height: 400px;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
        font-size: 13px;
        line-height: 1.4;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 12px;
        resize: vertical;
        background: #1e1e1e;
        color: #d4d4d4;
      `
      
      textarea.addEventListener('input', (e) => {
        if (!isApplyingExternal.value) {
          dirty.value = true
          emit('update:modelValue', e.target.value)
        }
      })

      textarea.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
          e.preventDefault()
          emit('save')
        }
        // 실행 취소 (Ctrl+Z)
        if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
          e.preventDefault()
          document.execCommand('undo')
        }
      })

      container.value.appendChild(textarea)
      editor.value = { type: 'fallback', element: textarea }
      isReady.value = true
    }

    // 외부에서 값 설정
    const setValue = (value) => {
      if (!editor.value) return
      
      isApplyingExternal.value = true
      try {
        if (editor.value.type === 'fallback') {
          editor.value.element.value = value || ''
        } else {
          // CodeMirror 에디터
          const currentValue = editor.value.state.doc.toString()
          if (currentValue !== value) {
            editor.value.dispatch({
              changes: {
                from: 0,
                to: currentValue.length,
                insert: value || ''
              }
            })
          }
        }
        dirty.value = false
      } finally {
        isApplyingExternal.value = false
      }
    }

    // 값 변경 감지
    watch(() => props.modelValue, (newVal) => {
      if (editor.value && newVal !== undefined) {
        setValue(newVal)
      }
    })

    // 컴포넌트 마운트
    onMounted(async () => {
      // 기존 에디터가 있으면 정리
      if (editor.value && editor.value.type !== 'fallback') {
        editor.value.destroy()
        editor.value = null
      }
      
      // 컨테이너 초기화
      if (container.value) {
        container.value.innerHTML = ''
      }
      
      await nextTick()
      await initEditor()
    })

    // 컴포넌트 언마운트
    onBeforeUnmount(() => {
      if (editor.value && editor.value.type !== 'fallback') {
        editor.value.destroy()
        editor.value = null
      }
    })

    return {
      container,
      isReady,
      dirty,
      statusText
    }
  }
})
</script>

<style lang="scss" scoped>
.code-editor {
  width: 100%;
  height: 100%;
  min-height: 400px;
  position: relative;
  
  .editor-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: #666;
    
    p {
      margin-top: 16px;
      font-size: 14px;
    }
  }
  
  .editor-container {
    width: 100%;
    height: 100%;
    min-height: 400px;
    max-height: 600px;
    border-radius: 8px;
    overflow: auto;
    border: 1px solid #e0e0e0;
    
    :deep(.cm-editor) {
      height: 100%;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 13px;
      line-height: 1.4;
      overflow: visible;
    }
    
    :deep(.cm-scroller) {
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      overflow: auto;
    }
    
    :deep(.cm-content) {
      padding: 16px;
      white-space: pre-wrap;
      word-wrap: break-word;
    }
    
    :deep(.cm-line) {
      padding: 0;
      line-height: 1.4;
    }
    
    .fallback-editor {
      outline: none;
      border: none;
      overflow: auto;
      
      &:focus {
        border-color: #1976d2;
        box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
      }
    }
  }
  
  .status-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    background: #f5f5f5;
    border-top: 1px solid #e0e0e0;
    border-radius: 0 0 8px 8px;
    font-size: 12px;
    color: #666;
    
    .status-text {
      flex: 1;
    }
  }
}

// 다크 테마 지원
:global(.body--dark) .status-bar {
  background: #2d2d2d;
  border-top-color: #404040;
  color: #ccc;
}
</style>


