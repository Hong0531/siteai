<template>
  <q-page class="analytics-page">
    <div class="page-header">
      <h1>분석</h1>
      <p>웹사이트 성과를 분석하고 인사이트를 얻으세요</p>
    </div>

    <div class="analytics-content">
      <q-card class="analytics-card">
        <q-card-section>
          <h3>사이트 방문자 통계</h3>
          <p>분석 데이터가 여기에 표시됩니다</p>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AnalyticsPage'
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

   // 전역 텍스트 색상
   h1, h2, h3, h4, h5, h6 {
     color: #ecf0f1;
  }
  
   p {
     color: rgba(236, 240, 241, 0.8);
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

.analytics-page {
  background: transparent;
  min-height: 100vh;
  padding: 20px;
  margin-bottom:50px;
}

.page-header {
  backdrop-filter: blur(20px);
  border-radius: 20px 20px 0 0;
  padding: 20px 30px;
  text-align: center;
  color: rgb(0, 0, 0);
  margin-bottom: 30px;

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

.analytics-card {
  background: rgb(119, 172, 241, 0.5);
  backdrop-filter: blur(20px);
  border-radius: 16px;

  h3 {
    font-size: 20px;
    font-weight: 600;
    color: #2c3e50;
    margin: 0 0 12px 0;
  }

  p {
    font-size: 14px;
    color: #4e4e4e;
    margin: 0;
  }
}

.body--dark{
  .analytics-card{
    box-shadow: none;
    h3{
      color: #cfcfcf;
    }
  }
}

@media (max-width:768px){

}

@media (max-width:480px){
  .page-header{
    h1{
      font-size: 30px;
    }
    p{
      font-size: 15px;
    }
  }
}
</style>
