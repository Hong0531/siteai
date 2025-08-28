import { defineBoot } from '#q-app/wrappers'

export default defineBoot(async ({ app }) => {
  // auth boot는 App.vue에서 처리하므로 여기서는 아무것도 하지 않음
  // 향후 인증 관련 전역 설정이 필요할 때 사용
})
