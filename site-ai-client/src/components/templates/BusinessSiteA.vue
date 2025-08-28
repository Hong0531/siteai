<template>
  <q-page class="business-page">
    <!-- Header -->
    <header class="site-header">
      <div class="container header-inner">
        <div class="logo">
          <div class="logo-mark">A</div>
          <span>기업 사이트 A</span>
        </div>
        <nav class="nav">
          <a href="#about">회사소개</a>
          <a href="#services">서비스</a>
          <a href="#portfolio">포트폴리오</a>
          <a href="#testimonials">후기</a>
          <a href="#news">뉴스</a>
          <a href="#contact">문의</a>
        </nav>
        <div class="nav-cta">
          <q-btn color="primary" unelevated label="문의하기" href="#contact" />
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <div class="eyebrow">Trusted by leading companies</div>
          <h1 class="headline">신뢰와 혁신으로 비즈니스를 성장시키는 파트너</h1>
          <p class="subhead">핵심 서비스에 집중한 전문 솔루션으로 고객의 성장을 가속합니다.</p>
          <div class="cta">
            <q-btn color="primary" unelevated label="상담 요청" href="#contact" />
            <q-btn color="primary" outline label="서비스 소개" href="#services" class="q-ml-sm" />
          </div>
          <div class="hero-quick">
            <span>✔ 10+년 업력</span>
            <span>✔ 300+ 프로젝트</span>
            <span>✔ 만족도 4.9/5.0</span>
          </div>
        </div>
        <div class="visual">
          <q-img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Company+Visual" alt="Company Visual" />
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section">
      <div class="container">
        <div class="section-header">
          <h2>About Us</h2>
          <p>연혁, 비전과 미션</p>
        </div>
        <div class="about-grid">
          <q-card flat bordered class="about-card">
            <h3>연혁</h3>
            <ul class="timeline">
              <li><strong>2024</strong> 글로벌 파트너십 체결 및 신규 서비스 출시</li>
              <li><strong>2021</strong> 200번째 프로젝트 달성</li>
              <li><strong>2018</strong> AI 기반 분석 서비스 도입</li>
              <li><strong>2014</strong> 법인 설립</li>
            </ul>
          </q-card>
          <q-card flat bordered class="about-card">
            <h3>비전 & 미션</h3>
            <p><strong>비전:</strong> 신뢰 기반의 혁신으로 고객의 지속 성장을 돕는 최고의 파트너</p>
            <p><strong>미션:</strong> 데이터와 기술을 바탕으로 측정 가능한 비즈니스 성과를 창출</p>
            <p><strong>가치:</strong> 고객 중심, 성과 지향, 지속 가능성</p>
          </q-card>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section id="services" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <h2>Our Services</h2>
          <p>핵심 역량에 집중한 전문 서비스</p>
        </div>
        <div class="grid-3">
          <q-card v-for="s in services" :key="s.title" flat bordered class="service-card">
            <div class="service-icon">{{ s.icon }}</div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
          </q-card>
        </div>
      </div>
    </section>

    <!-- Portfolio -->
    <section id="portfolio" class="section">
      <div class="container">
        <div class="section-header">
          <h2>Project Cases</h2>
          <p>실제 성과로 증명하는 프로젝트 사례</p>
        </div>
        <div class="portfolio-grid">
          <q-card v-for="p in portfolios" :key="p.title" flat bordered class="portfolio-card">
            <q-img :src="p.src" :alt="p.title" ratio="16/9" />
            <div class="cap">{{ p.title }}</div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <h2>고객 후기</h2>
          <p>파트너들의 생생한 피드백</p>
        </div>
        <div class="testimonials-grid">
          <q-card v-for="t in testimonials" :key="t.name" flat bordered class="t-card">
            <p class="t-quote">{{ t.quote }}</p>
            <div class="t-person">
              <q-avatar size="36px" color="primary" text-color="white">{{ t.initials }}</q-avatar>
              <div>
                <div class="t-name">{{ t.name }}</div>
                <div class="t-role">{{ t.role }}</div>
              </div>
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- News -->
    <section id="news" class="section">
      <div class="container">
        <div class="section-header">
          <h2>뉴스 & 공지</h2>
          <p>최신 소식과 안내사항</p>
        </div>
        <div class="news-grid">
          <div class="news-list">
            <div v-for="n in news" :key="n.date + n.title" class="news-item">
              <div class="news-date">{{ n.date }}</div>
              <div class="news-title">{{ n.title }}</div>
            </div>
          </div>
          <div class="notice">
            <strong>공지:</strong> 고객센터 운영시간이 변경되었습니다. (평일 09:00 ~ 18:00)
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <h2>문의하기</h2>
          <p>프로젝트 상담을 요청해 주세요</p>
        </div>
        <div class="contact-grid">
          <q-card flat bordered class="form-card">
            <form @submit.prevent="onSubmit">
              <div class="form-row">
                <q-input v-model="form.name" outlined dense label="이름" :rules="[val=>!!val||'필수']" />
                <q-input v-model="form.email" outlined dense type="email" label="이메일" :rules="[val=>!!val||'필수']" />
              </div>
              <div class="form-row q-mt-sm">
                <q-input v-model="form.company" outlined dense label="회사명" />
                <q-input v-model="form.phone" outlined dense label="연락처" />
              </div>
              <q-input v-model="form.message" outlined autogrow type="textarea" class="q-mt-sm" label="문의 내용" :rules="[val=>!!val||'필수']" />
              <div class="form-actions">
                <q-btn type="submit" color="primary" unelevated label="문의 보내기" />
              </div>
            </form>
          </q-card>
          <q-card flat bordered class="map-card">
            <div class="map">지도 위치(예: 서울 강남) 표시 영역</div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer-grid">
        <div class="company">
          <div class="logo">
            <div class="logo-mark">A</div>
            <span>기업 사이트 A</span>
          </div>
          <div>사업자등록번호: 123-45-67890 | 대표: 홍길동</div>
          <div>주소: 서울특별시 강남구 테헤란로 123</div>
        </div>
        <div class="links">
          <a href="#about">회사소개</a> · <a href="#services">서비스</a> · <a href="#contact">문의</a>
        </div>
        <div class="social">
          <a href="#" aria-label="LinkedIn">in</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="X">x</a>
        </div>
      </div>
      <div class="container copyright">© {{ new Date().getFullYear() }} Company A. All rights reserved.</div>
    </footer>
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'BusinessSiteA',
  setup() {
    const services = ref([
      { icon: '💡', title: '전략 컨설팅', desc: '시장 분석과 데이터 인사이트를 통한 성장 전략 수립' },
      { icon: '🧩', title: '디지털 전환', desc: '업무 효율화를 위한 시스템 구축 및 자동화' },
      { icon: '🚀', title: '마케팅 퍼포먼스', desc: '성과 지향 광고/캠페인 운영 및 최적화' },
      { icon: '🔒', title: '보안/컴플라이언스', desc: '엔터프라이즈급 보안 정책 수립과 점검' }
    ])

    const portfolios = ref([
      { title: '제조 A사 디지털 전환 (생산성 35%↑)', src: 'https://via.placeholder.com/300x200/50E3C2/FFFFFF?text=Case+A' },
      { title: '핀테크 B사 보안 고도화 (사고 0건 유지)', src: 'https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Case+B' },
      { title: '리테일 C사 마케팅 ROAS 2.1배', src: 'https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Case+C' }
    ])

    const testimonials = ref([
      { name: '홍지수', role: '전략기획, D사', quote: '프로젝트 운영이 체계적이고, 결과물이 명확합니다.', initials: 'HJ' },
      { name: '문성훈', role: '운영총괄, E사', quote: '도입 이후 팀 생산성이 눈에 띄게 향상되었습니다.', initials: 'MS' },
      { name: '신예린', role: '보안담당, F사', quote: '보안 점검과 가이드 덕분에 리스크를 크게 낮췄어요.', initials: 'SY' }
    ])

    const news = ref([
      { date: '2025-08-10', title: '신규 파트너십 체결 안내' },
      { date: '2025-07-22', title: 'AI 분석 서비스 베타 오픈' },
      { date: '2025-06-30', title: '보안 컨설팅 세미나 개최' },
      { date: '2025-06-02', title: 'ISO 인증 갱신 완료' }
    ])

    const form = ref({ name: '', email: '', company: '', phone: '', message: '' })
    const onSubmit = () => {
      alert('문의가 접수되었습니다. 빠르게 연락드리겠습니다.')
      form.value = { name: '', email: '', company: '', phone: '', message: '' }
    }

    return { services, portfolios, testimonials, news, form, onSubmit }
  }
})
</script>

<style lang="scss" scoped>
.business-page {
  background: #ffffff;
}

.container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 20px;
}

.site-header {
  position: top;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(2, 6, 23, 0.08);
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  color: #0f172a;
}
.logo-mark {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #2563eb;
  display: grid;
  place-items: center;
  color: #fff;
  font-weight: 800;
}
.nav {
  display: flex;
  align-items: center;
  gap: 18px;
}
.nav a {
  text-decoration: none;
  color: #0f172a;
  font-weight: 600;
}
.nav a:hover { color: #2563eb; }
.nav-cta { display: flex; align-items: center; gap: 12px; }

.hero {
  background: linear-gradient(180deg, #ffffff 0%, rgba(240, 245, 255, 0.7) 35%, #ffffff 100%);
  padding: 80px 0 64px;
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  align-items: center;
}
.eyebrow {
  display: inline-block;
  font-weight: 600;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2563eb;
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.18);
  padding: 6px 10px;
  border-radius: 999px;
  margin-bottom: 14px;
}
.headline {
  font-size: 42px;
  line-height: 1.15;
  font-weight: 800;
  margin: 0 0 12px;
  color: #0f172a;
}
.subhead { font-size: 18px; line-height: 1.6; color: #334155; margin: 0 0 22px; }
.cta { margin-bottom: 6px; }
.hero-quick { display: flex; gap: 16px; margin-top: 18px; color: #475569; }
.visual { border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); background: #e2e8f0; }

.section { padding: 72px 0; }
.section-alt { background: #f8fafc; }
.section-header { text-align: center; margin-bottom: 28px; }
.section-header h2 { margin: 0 0 10px; font-size: 30px; font-weight: 800; color: #0f172a; }
.section-header p { margin: 0; color: #475569; }

.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
.about-card { border-radius: 16px; padding: 20px; background: #fff; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06); }
.timeline { list-style: none; padding: 0; margin: 10px 0 0; border-left: 2px solid rgba(15,23,42,.08); }
.timeline li { padding: 10px 0 10px 12px; position: relative; }
.timeline li::before { content: ''; position: absolute; left: -6px; top: 16px; width: 10px; height: 10px; background: #2563eb; border-radius: 50%; }

.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.service-card { border-radius: 16px; padding: 20px; background: #fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); transition: .2s; }
.service-card:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(0,0,0,.08); }
.service-icon { width: 48px; height: 48px; border-radius: 12px; display: grid; place-items: center; background: rgba(37,99,235,.08); border: 1px solid rgba(37, 99, 235, 0.18); color: #2563eb; font-weight: 800; margin-bottom: 10px; }

.portfolio-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.portfolio-card { border-radius: 16px; overflow: hidden; background: #fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
.cap { padding: 12px 14px; font-weight: 600; color: #0f172a; }

.testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.t-card { border-radius: 16px; padding: 18px; background: #fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
.t-quote { margin: 8px 0 12px; color: #1f2937; }
.t-person { display: flex; align-items: center; gap: 10px; }
.t-name { font-weight: 800; color: #0f172a; }
.t-role { color: #6b7280; font-size: 13px; }

.news-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }
.news-list { border-radius: 16px; overflow: hidden; background: #fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
.news-item { display: flex; gap: 12px; padding: 14px; border-bottom: 1px solid rgba(2, 6, 23, 0.08); align-items: center; }
.news-item:last-child { border-bottom: 0; }
.news-date { font-weight: 700; color: #2563eb; min-width: 86px; }
.news-title { font-weight: 700; color: #0f172a; }
.notice { border-radius: 16px; padding: 16px; background: #f1f5f9; }

.contact-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 24px; }
.form-card, .map-card { border-radius: 16px; padding: 16px; background: #fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.form-actions { display: flex; justify-content: flex-end; margin-top: 12px; }
.map { width: 100%; height: 300px; background: #e2e8f0; border-radius: 12px; display: grid; place-items: center; color: #475569; }

.footer { background: #0b1220; color: #cbd5e1; padding: 32px 0 14px; margin-top: 40px; }
.footer-grid { display: grid; grid-template-columns: 1.2fr 1fr auto; gap: 20px; align-items: center; }
.company { display: flex; flex-direction: column; gap: 6px; }
.links { color: #9ca3af; }
.social { display: flex; gap: 12px; }
.social a { color: #9ca3af; text-decoration: none; font-weight: 700; }
.social a:hover { color: #e5e7eb; }
.copyright { text-align: center; font-size: 12px; color: #94a3b8; padding-top: 10px; }

@media (max-width: 1024px) {
  .hero-grid { 
    grid-template-columns: 1fr; 
    gap: 30px;
    text-align: center;
  }
  
  .about-grid { 
    grid-template-columns: 1fr; 
    gap: 24px;
  }
  
  .grid-3 { 
    grid-template-columns: 1fr 1fr; 
    gap: 16px;
  }
  
  .portfolio-grid { 
    grid-template-columns: 1fr 1fr; 
    gap: 16px;
  }
  
  .testimonials-grid { 
    grid-template-columns: 1fr 1fr; 
    gap: 16px;
  }
  
  .news-grid { 
    grid-template-columns: 1fr; 
    gap: 20px;
  }
  
  .contact-grid { 
    grid-template-columns: 1fr; 
    gap: 20px;
  }
  
  .footer-grid { 
    grid-template-columns: 1fr; 
    gap: 20px;
    text-align: center;
  }
  
  .headline {
    font-size: 36px;
  }
  
  .section-header h2 {
    font-size: 28px;
  }
}

@media (max-width: 768px) {
  .header-inner {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .nav {
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .nav-cta {
    margin-top: 10px;
  }
  
  .hero {
    padding: 60px 0;
  }
  
  .headline {
    font-size: 32px;
  }
  
  .subhead {
    font-size: 16px;
  }
  
  .hero-quick {
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }
  
  .section {
    padding: 60px 0;
  }
  
  .section-header h2 {
    font-size: 26px;
  }
  
  .about-card {
    padding: 16px;
  }
  
  .service-card {
    padding: 16px;
  }
  
  .portfolio-card {
    border-radius: 12px;
  }
  
  .t-card {
    padding: 16px;
  }
  
  .news-item {
    padding: 12px;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

@media (max-width: 600px) {
  .grid-3, .portfolio-grid, .testimonials-grid { 
    grid-template-columns: 1fr; 
    gap: 16px;
  }
  
  .headline { 
    font-size: 28px; 
  }
  
  .section-header h2 {
    font-size: 24px;
  }
  
  .container {
    padding: 0 20px;
  }
  
  .hero {
    padding: 50px 0;
  }
  
  .section {
    padding: 50px 0;
  }
  
  .about-card, .service-card, .portfolio-card, .t-card {
    padding: 20px;
  }
  
  .form-card, .map-card {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 16px;
  }
  
  .headline {
    font-size: 24px;
  }
  
  .section-header h2 {
    font-size: 22px;
  }
  
  .hero {
    padding: 40px 0;
  }
  
  .section {
    padding: 40px 0;
  }
  
  .about-card, .service-card, .portfolio-card, .t-card {
    padding: 16px;
  }
  
  .form-card, .map-card {
    padding: 16px;
  }
  
  .btn {
    padding: 10px 20px;
    font-size: 14px;
  }
}
</style>


