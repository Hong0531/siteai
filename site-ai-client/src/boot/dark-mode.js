import { boot } from 'quasar/wrappers'

export default boot(({ app }) => {
  const { $q } = app.config.globalProperties

  // 앱 시작 시 저장된 다크모드 설정 불러오기
  const initializeDarkMode = () => {
    const savedDarkMode = localStorage.getItem('darkMode')
    
    if (savedDarkMode !== null) {
      const isDark = savedDarkMode === 'true'
      $q.dark.set(isDark)
    } else {
      // 기본값: 시스템 설정 따르기
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      $q.dark.set(prefersDark)
      localStorage.setItem('darkMode', prefersDark.toString())
    }
  }

  // 시스템 다크모드 변경 감지
  const watchSystemDarkMode = () => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    mediaQuery.addEventListener('change', (e) => {
      // 사용자가 수동으로 설정하지 않은 경우에만 시스템 설정 따르기
      const userSetDarkMode = localStorage.getItem('userSetDarkMode')
      if (!userSetDarkMode) {
        $q.dark.set(e.matches)
        localStorage.setItem('darkMode', e.matches.toString())
      }
    })
  }

  // 전역 다크모드 토글 함수
  app.config.globalProperties.$toggleDarkMode = (value) => {
    console.log('Toggling dark mode to:', value) // 디버깅용
    $q.dark.set(value)
    localStorage.setItem('darkMode', value.toString())
    localStorage.setItem('userSetDarkMode', 'true') // 사용자가 수동으로 설정했음을 표시
    
    // body 클래스 강제 업데이트 (필요시)
    if (value) {
      document.body.classList.add('body--dark')
    } else {
      document.body.classList.remove('body--dark')
    }
    
    return value
  }

  // 현재 다크모드 상태 확인 함수
  app.config.globalProperties.$isDarkMode = () => {
    return $q.dark.isActive
  }

  // 초기화 실행
  initializeDarkMode()
  watchSystemDarkMode()
})
