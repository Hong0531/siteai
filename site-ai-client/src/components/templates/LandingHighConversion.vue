<template>
  <q-page class="landing-page">
    <!-- Hero -->
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__content">
          <div class="eyebrow">신뢰할 수 있는 비즈니스 성장 파트너</div>
          <h1 class="headline">
            전환을 만드는 랜딩 페이지로<br />지금 바로 성장하세요
          </h1>
          <p class="subhead">
            명확한 가치 제안, 강력한 사회적 증거, 설득력 있는 CTA로 방문자를 고객으로 전환합니다.
          </p>

          <div class="cta-group">
            <q-btn color="primary" unelevated class="cta-primary" size="lg" label="지금 시작하기" />
            <q-btn color="primary" outline class="cta-secondary" size="lg" label="데모 보기" />
          </div>

          <div class="social-proof">
            <q-icon name="verified" color="positive" size="24px" />
            <span>5,000+ 팀이 신뢰합니다</span>
            <q-separator spaced vertical />
            <q-icon name="star" color="amber" size="20px" />
            <span>평점 4.9 / 5.0</span>
          </div>
        </div>

        <div class="hero__visual">
          <q-card flat class="visual-card">
            <q-img src="http://v1api.gosky.kr/file/files/test_backimage3_2fc5c4ea-f4bc-41c1-8132-6186275f79fd.jpg" alt="제품 미리보기" class="visual-img" />
          </q-card>
        </div>
      </div>
    </section>

    <!-- Features / Services -->
    <section class="section features">
      <div class="container">
        <div class="section-header">
          <h2>전환을 높이는 핵심 요소</h2>
          <p>방문자가 가치와 신뢰를 빠르게 이해하도록 설계된 구성</p>
        </div>

        <div class="grid-3">
          <q-card v-for="f in features" :key="f.title" flat bordered class="feature-card">
            <div class="feature-icon">
              <q-icon :name="f.icon" color="primary" size="32px" />
            </div>
            <div class="feature-body">
              <h3>{{ f.title }}</h3>
              <p>{{ f.description }}</p>
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section testimonials">
      <div class="container">
        <div class="section-header">
          <h2>고객들이 증명합니다</h2>
          <p>실제 사용자들의 피드백으로 신뢰를 쌓으세요</p>
        </div>

        <div class="grid-3">
          <q-card v-for="t in testimonials" :key="t.name" flat bordered class="testimonial-card">
            <q-icon name="format_quote" size="28px" color="primary" />
            <p class="quote">{{ t.quote }}</p>
            <div class="person">
              <q-avatar size="32px" color="primary" text-color="white">{{ t.initials }}</q-avatar>
              <div>
                <div class="name">{{ t.name }}</div>
                <div class="role">{{ t.role }}</div>
              </div>
            </div>
            <div class="rating">
              <q-icon v-for="n in 5" :key="n" name="star" :color="n <= t.rating ? 'amber' : 'grey-4'" size="16px" />
            </div>
          </q-card>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section class="section pricing">
      <div class="container">
        <div class="section-header">
          <h2>간단하고 투명한 가격</h2>
          <p>팀의 규모와 단계에 맞게 선택하세요</p>
        </div>

        <div class="grid-3 pricing-grid">
          <q-card v-for="p in plans" :key="p.name" flat bordered class="price-card" :class="{ popular: p.popular }">
            <div class="price-card__header">
              <div class="plan-name">{{ p.name }}</div>
              <div v-if="p.popular" class="badge">가장 인기</div>
            </div>

            <div class="price">
              <span class="amount">{{ p.price }}</span>
              <span class="period">/월</span>
            </div>

            <ul class="features-list">
              <li v-for="item in p.features" :key="item">
                <q-icon name="check" color="positive" size="18px" />
                <span>{{ item }}</span>
              </li>
            </ul>

            <q-btn :color="p.popular ? 'primary' : 'grey-8'" unelevated class="btn-full" label="시작하기" />
          </q-card>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section faq">
      <div class="container">
        <div class="section-header">
          <h2>자주 묻는 질문</h2>
          <p>가장 많이 받는 질문에 대한 답변</p>
        </div>

        <q-list bordered class="faq-list">
          <q-expansion-item
            v-for="(q, idx) in faqs"
            :key="idx"
            :label="q.q"
            flat
            :caption="q.caption"
            icon="help_outline"
            class="help-list"
          >
            <q-card>
              <q-card-section>
                {{ q.a }}
              </q-card-section>
            </q-card>
          </q-expansion-item>
        </q-list>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer__grid">
        <div class="brand">
          <div class="logo">
            <q-icon name="bolt" color="primary" size="28px" />
            <span>SiteAI</span>
          </div>
          <p>아이디어를 전환으로. 몇 분만에 프로급 랜딩 페이지를 만들어요.</p>
        </div>
        <div class="links">
          <a href="#">개인정보처리방침</a>
          <a href="#">이용약관</a>
          <a href="#">문의하기</a>
        </div>
        <div class="cta-inline">
          <q-btn color="primary" unelevated label="무료로 시작하기" />
        </div>
      </div>
      <div class="container copyright">© {{ new Date().getFullYear() }} SiteAI. All rights reserved.</div>
    </footer>
  </q-page>
  
</template>

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'LandingHighConversion',
  setup() {
    const features = ref([
      { icon: 'speed', title: '초고속 제작', description: '직관적인 빌더와 템플릿으로 몇 분 만에 완성' },
      { icon: 'security', title: '신뢰 중심 설계', description: '사회적 증거와 보증 배지를 통한 신뢰 형성' },
      { icon: 'insights', title: '분석과 최적화', description: '실시간 분석으로 CTA와 카피를 지속적으로 개선' },
      { icon: 'devices', title: '완벽한 반응형', description: '모든 디바이스에서 최적의 경험 제공' },
      { icon: 'auto_awesome', title: 'AI 카피 제안', description: '더 높은 전환을 위한 카피 추천' },
      { icon: 'palette', title: '브랜드 일관성', description: '색상/타이포를 손쉽게 브랜드에 맞춤' }
    ])

    const testimonials = ref([
      { name: '김민지', role: '마케팅 매니저, A사', quote: '이틀 만에 전환율이 2.3배 올랐어요.', rating: 5, initials: 'MJ' },
      { name: '박지훈', role: '대표, 스타트업 B', quote: '세팅이 간단하고, 디자인이 정말 깔끔합니다.', rating: 5, initials: 'JH' },
      { name: '이서윤', role: '프로덕트 리드, C사', quote: '팀이 바로 실행할 수 있는 체계적인 구성.', rating: 4, initials: 'SY' }
    ])

    const plans = ref([
      { name: 'Starter', price: '₩0', popular: false, features: ['기본 블록', '기초 분석', '커뮤니티 지원'] },
      { name: 'Pro', price: '₩19,000', popular: true, features: ['모든 블록', '고급 분석', 'A/B 테스트', '우선 지원'] },
      { name: 'Business', price: '₩49,000', popular: false, features: ['팀 협업', '확장 권한', '맞춤 가이드', '전담 지원'] }
    ])

    const faqs = ref([
      { q: '정말 몇 분만에 만들 수 있나요?', caption: '구현 난이도', a: '프리셋과 블록을 조합하면 평균 10분 내에 초안이 완성됩니다.' },
      { q: '무료 요금제로도 충분할까요?', caption: '요금제', a: '간단한 캠페인이라면 Starter로 충분합니다. 최적화 기능은 Pro부터 제공됩니다.' },
      { q: '내 도메인을 연결할 수 있나요?', caption: '퍼블리시', a: '예. DNS 설정을 통해 커스텀 도메인을 연결할 수 있습니다.' },
      { q: '팀 협업은 어떻게 하나요?', caption: '협업', a: 'Business 요금제에서 권한과 승인 흐름을 제공합니다.' }
    ])

    return { features, testimonials, plans, faqs }
  }
})
</script>

<style lang="scss" scoped>
.landing-page {
  background:#fff;
}

.container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 20px;
}

.hero {
  padding: 72px 0 56px;
}

.hero__grid {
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
  font-size: 44px;
  line-height: 1.15;
  font-weight: 800;
  margin: 0 0 12px;
  color: #0f172a;
}

.subhead {
  font-size: 18px;
  line-height: 1.6;
  color: #334155;
  margin: 0 0 22px;
}

.cta-group {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}

.social-proof {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #475569;
}

.hero__visual .visual-card {
  border-radius: 20px;
  overflow: hidden;
}

.visual-img {
  height: 340px;
  object-fit: cover;
}

.section {
  padding: 64px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 28px;
  h2 {
    margin: 0 0 10px;
    font-size: 28px;
    font-weight: 800;
    color: #0f172a;
  }
  p {
    margin: 0;
    color: #475569;
  }
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.feature-card {
  padding: 18px 18px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}
.feature-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.18);
  border-radius: 12px;
  margin-bottom: 12px;
}
.feature-body h3 {
  margin: 0 0 6px;
  font-weight: 700;
  color: #111827;
}
.feature-body p {
  margin: 0;
  color: #475569;
}

.testimonial-card {
  padding: 18px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.9);
}
.testimonial-card .quote {
  margin: 10px 0 16px;
  color: #1f2937;
}
.testimonial-card .person {
  display: flex;
  align-items: center;
  gap: 10px;
}
.testimonial-card .name { font-weight: 700; color: #111827; }
.testimonial-card .role { color: #6b7280; font-size: 13px; }
.testimonial-card .rating { margin-top: 8px; }

.pricing-grid .price-card {
  padding: 18px;
  border-radius: 14px;
  background: #ffffff;
}
.price-card.popular {
  border-color: #2563eb;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.15);
}
.price-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price-card .badge {
  font-size: 11px;
  color: #2563eb;
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.18);
  border-radius: 999px;
  padding: 4px 8px;
}
.price {
  margin: 8px 0 12px;
}
.price .amount {
  font-size: 28px;
  font-weight: 800;
  color: #0f172a;
  margin-right: 4px;
}
.price .period { color: #6b7280; }

.help-list{
 // border: 1px solid rgb(118, 118, 118);
  color:black;
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0 0 14px;
  display: grid;
  gap: 8px;
}
.features-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1268f2;
}
.btn-full { width: 100%; }

.faq-list { border-radius: 12px; border: 1px solid rgb(150, 150, 150); overflow: hidden; color:black;}

.footer {
  background: #0b1220;
  color: #cbd5e1;
  padding: 32px 0 14px;
}
.footer__grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr auto;
  gap: 20px;
  align-items: center;
}
.footer .logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #e2e8f0;
  font-weight: 800;
}
.footer .links {
  display: flex;
  gap: 16px;
}
.footer .links a { color: #9ca3af; text-decoration: none; }
.footer .links a:hover { color: #e5e7eb; }
.copyright {
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
  padding-top: 10px;
}

@media (max-width: 1024px) {
  .hero__grid { 
    grid-template-columns: 1fr; 
    gap: 40px;
    text-align: center;
  }
  
  .visual-img { 
    height: 260px; 
  }
  
  .grid-3 { 
    grid-template-columns: 1fr 1fr; 
    gap: 20px;
  }
  
  .footer__grid { 
    grid-template-columns: 1fr; 
    gap: 20px;
    text-align: center;
  }
  
  .headline {
    font-size: 38px;
  }
  
  .section-header h2 {
    font-size: 2.5rem;
  }
}

@media (max-width: 768px) {
  .hero__grid {
    gap: 30px;
  }
  
  .headline {
    font-size: 32px;
  }
  
  .subhead {
    font-size: 16px;
  }
  
  .cta-group {
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }
  
  .social-proof {
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }
  
  .section {
    padding: 60px 0;
  }
  
  .section-header h2 {
    font-size: 2.25rem;
  }
  
  .container {
    padding: 0 20px;
  }
  
  .feature-card, .testimonial-card, .price-card {
    padding: 20px;
  }
  
  .faq-list {
    margin: 0 20px;
  }
}

@media (max-width: 600px) {
  .headline { 
    font-size: 28px; 
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
  
  .grid-3 { 
    grid-template-columns: 1fr; 
    gap: 20px;
  }
  
  .hero {
    padding: 60px 0;
  }
  
  .section {
    padding: 50px 0;
  }
  
  .container {
    padding: 0 16px;
  }
  
  .feature-card, .testimonial-card, .price-card {
    padding: 16px;
  }
  
  .cta-primary, .cta-secondary {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .headline {
    font-size: 24px;
  }
  
  .section-header h2 {
    font-size: 1.75rem;
  }
  
  .subhead {
    font-size: 15px;
  }
  
  .hero {
    padding: 50px 0;
  }
  
  .section {
    padding: 40px 0;
  }
  
  .container {
    padding: 0 12px;
  }
  
  .feature-card, .testimonial-card, .price-card {
    padding: 16px;
  }
  
  .eyebrow {
    font-size: 11px;
    padding: 4px 8px;
  }
  
  .cta-primary, .cta-secondary {
    padding: 12px 20px;
    font-size: 14px;
  }
}

@media (max-width: 360px) {
  .headline {
    font-size: 22px;
  }
  
  .section-header h2 {
    font-size: 1.5rem;
  }
  
  .hero {
    padding: 40px 0;
  }
  
  .section {
    padding: 30px 0;
  }
  
  .container {
    padding: 0 10px;
  }
  
  .feature-card, .testimonial-card, .price-card {
    padding: 12px;
  }
}
</style>


