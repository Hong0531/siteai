<template>
  <div class="blog-template">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <div class="logo-icon">📝</div>
            <div class="logo-text">
              <h1>Creative Blog</h1>
              <p>아이디어와 인사이트를 나누는 공간</p>
            </div>
          </div>
          <nav class="nav">
            <a href="#home" class="nav-link">홈</a>
            <a href="#articles" class="nav-link">글</a>
            <a href="#categories" class="nav-link">카테고리</a>
            <a href="#about" class="nav-link">소개</a>
            <a href="#contact" class="nav-link">연락</a>
          </nav>
          <div class="header-actions">
            <button class="search-btn">🔍</button>
            <button class="subscribe-btn">구독하기</button>
          </div>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <span class="hero-badge">Featured Post</span>
            <h2 class="hero-title">창의적인 아이디어를 현실로 만드는 방법</h2>
            <p class="hero-description">
              디자인과 개발의 경계에서 새로운 가능성을 발견하고, 
              사용자 경험을 혁신하는 방법을 함께 탐구해보세요.
            </p>
            <div class="hero-meta">
              <div class="author">
                <img src="https://via.placeholder.com/100x100/50E3C2/FFFFFF?text=Author" alt="Author" class="author-avatar" />
                <div class="author-info">
                  <span class="author-name">김창의</span>
                  <span class="post-date">2024년 1월 15일</span>
                </div>
              </div>
              <div class="read-time">
                <span class="time-icon">⏱️</span>
                <span>8분 읽기</span>
              </div>
            </div>
            <button class="read-more-btn">전체 글 읽기</button>
          </div>
          <div class="hero-image">
            <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Featured+Post" alt="Featured Post" />
            <div class="image-overlay">
              <div class="category-tag">디자인</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <main class="main-content">
      <div class="container">
        <div class="content-grid">
          <!-- Articles Section -->
          <section class="articles-section">
            <div class="section-header">
              <h2>최신 글</h2>
              <div class="filter-tabs">
                <button class="filter-tab active">전체</button>
                <button class="filter-tab">디자인</button>
                <button class="filter-tab">개발</button>
                <button class="filter-tab">인사이트</button>
              </div>
            </div>

            <div class="articles-grid">
              <article class="article-card featured">
                <div class="article-image">
                  <img src="https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Article+1" alt="Article 1" />
                  <div class="article-overlay">
                    <div class="category-tag">개발</div>
                    <div class="read-more">읽기 →</div>
                  </div>
                </div>
                <div class="article-content">
                  <div class="article-meta">
                    <span class="category">개발</span>
                    <span class="date">2024.01.12</span>
                  </div>
                  <h3 class="article-title">모던 웹 개발 트렌드 2024</h3>
                  <p class="article-excerpt">
                    올해 주목해야 할 웹 개발 기술과 프레임워크를 소개합니다. 
                    성능, 접근성, 사용자 경험을 모두 고려한 개발 방법을 알아보세요.
                  </p>
                  <div class="article-footer">
                    <div class="author-mini">
                      <img src="https://via.placeholder.com/100x100/50E3C2/FFFFFF?text=Author" alt="Author" />
                      <span>이개발</span>
                    </div>
                    <div class="article-stats">
                      <span>👁️ 1.2k</span>
                      <span>💬 24</span>
                    </div>
                  </div>
                </div>
              </article>

              <article class="article-card">
                <div class="article-image">
                  <img src="https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Article+2" alt="Article 2" />
                  <div class="article-overlay">
                    <div class="category-tag">디자인</div>
                    <div class="read-more">읽기 →</div>
                  </div>
                </div>
                <div class="article-content">
                  <div class="article-meta">
                    <span class="category">디자인</span>
                    <span class="date">2024.01.10</span>
                  </div>
                  <h3 class="article-title">UI/UX 디자인의 미래</h3>
                  <p class="article-excerpt">
                    AI와 머신러닝이 디자인에 미치는 영향과 
                    새로운 사용자 경험 패러다임을 탐구합니다.
                  </p>
                  <div class="article-footer">
                    <div class="author-mini">
                      <img src="https://via.placeholder.com/100x100/50E3C2/FFFFFF?text=Author" alt="Author" />
                      <span>박디자인</span>
                    </div>
                    <div class="article-stats">
                      <span>👁️ 856</span>
                      <span>💬 18</span>
                    </div>
                  </div>
                </div>
              </article>

              <article class="article-card">
                <div class="article-image">
                  <img src="https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Article+3" alt="Article 3" />
                  <div class="article-overlay">
                    <div class="category-tag">인사이트</div>
                    <div class="read-more">읽기 →</div>
                  </div>
                </div>
                <div class="article-content">
                  <div class="article-meta">
                    <span class="category">인사이트</span>
                    <span class="date">2024.01.08</span>
                  </div>
                  <h3 class="article-title">성공적인 프로젝트 관리법</h3>
                  <p class="article-excerpt">
                    팀 협업과 프로젝트 진행에서 발생하는 문제들을 
                    효과적으로 해결하는 방법을 공유합니다.
                  </p>
                  <div class="article-footer">
                    <div class="author-mini">
                      <img src="https://via.placeholder.com/100x100/50E3C2/FFFFFF?text=Author" alt="Author" />
                      <span>최매니저</span>
                    </div>
                    <div class="article-stats">
                      <span>👁️ 1.5k</span>
                      <span>💬 32</span>
                    </div>
                  </div>
                </div>
              </article>

              <article class="article-card">
                <div class="article-image">
                  <img src="https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Article+4" alt="Article 4" />
                  <div class="article-overlay">
                    <div class="category-tag">개발</div>
                    <div class="read-more">읽기 →</div>
                  </div>
                </div>
                <div class="article-content">
                  <div class="article-meta">
                    <span class="category">개발</span>
                    <span class="date">2024.01.05</span>
                  </div>
                  <h3 class="article-title">Vue.js 3.0 마이그레이션 가이드</h3>
                  <p class="article-excerpt">
                    Vue.js 2에서 3으로 업그레이드하는 과정과 
                    새로운 기능들을 활용하는 방법을 설명합니다.
                  </p>
                  <div class="article-footer">
                    <div class="author-mini">
                      <img src="https://via.placeholder.com/100x100/50E3C2/FFFFFF?text=Author" alt="Author" />
                      <span>정프론트</span>
                    </div>
                    <div class="article-stats">
                      <span>👁️ 2.1k</span>
                      <span>💬 45</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div class="pagination">
              <button class="page-btn prev">← 이전</button>
              <div class="page-numbers">
                <button class="page-btn active">1</button>
                <button class="page-btn">2</button>
                <button class="page-btn">3</button>
                <span class="page-dots">...</span>
                <button class="page-btn">12</button>
              </div>
              <button class="page-btn next">다음 →</button>
            </div>
          </section>

          <!-- Sidebar -->
          <aside class="sidebar">
            <!-- Newsletter Subscription -->
            <div class="sidebar-widget newsletter">
              <div class="widget-header">
                <h3>📧 뉴스레터 구독</h3>
                <p>최신 글과 인사이트를 받아보세요</p>
              </div>
              <form class="newsletter-form">
                <input type="email" placeholder="이메일 주소" required />
                <button type="submit">구독하기</button>
              </form>
            </div>

            <!-- Popular Posts -->
            <div class="sidebar-widget popular-posts">
              <div class="widget-header">
                <h3>🔥 인기 글</h3>
              </div>
              <div class="popular-list">
                <div class="popular-item">
                  <img src="https://via.placeholder.com/200x150/4A90E2/FFFFFF?text=Popular+1" alt="Popular 1" />
                  <div class="popular-content">
                    <h4>성공적인 스타트업의 공통점</h4>
                    <span class="views">👁️ 3.2k</span>
                  </div>
                </div>
                <div class="popular-item">
                  <img src="https://via.placeholder.com/200x150/50E3C2/FFFFFF?text=Popular+2" alt="Popular 2" />
                  <div class="popular-content">
                    <h4>디자인 시스템 구축하기</h4>
                    <span class="views">👁️ 2.8k</span>
                  </div>
                </div>
                <div class="popular-item">
                  <img src="https://via.placeholder.com/200x150/F5A623/FFFFFF?text=Popular+3" alt="Popular 3" />
                  <div class="popular-content">
                    <h4>효율적인 코드 리뷰</h4>
                    <span class="views">👁️ 2.1k</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Categories -->
            <div class="sidebar-widget categories">
              <div class="widget-header">
                <h3>📂 카테고리</h3>
              </div>
              <div class="category-list">
                <a href="#" class="category-item">
                  <span class="category-name">디자인</span>
                  <span class="category-count">24</span>
                </a>
                <a href="#" class="category-item">
                  <span class="category-name">개발</span>
                  <span class="category-count">31</span>
                </a>
                <a href="#" class="category-item">
                  <span class="category-name">인사이트</span>
                  <span class="category-count">18</span>
                </a>
                <a href="#" class="category-item">
                  <span class="category-name">트렌드</span>
                  <span class="category-count">15</span>
                </a>
                <a href="#" class="category-item">
                  <span class="category-name">튜토리얼</span>
                  <span class="category-count">22</span>
                </a>
              </div>
            </div>

            <!-- Tags -->
            <div class="sidebar-widget tags">
              <div class="widget-header">
                <h3>🏷️ 태그</h3>
              </div>
              <div class="tag-cloud">
                <a href="#" class="tag">UI/UX</a>
                <a href="#" class="tag">Vue.js</a>
                <a href="#" class="tag">React</a>
                <a href="#" class="tag">디자인</a>
                <a href="#" class="tag">개발</a>
                <a href="#" class="tag">프로젝트</a>
                <a href="#" class="tag">협업</a>
                <a href="#" class="tag">트렌드</a>
                <a href="#" class="tag">인사이트</a>
                <a href="#" class="tag">튜토리얼</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>

    <!-- Newsletter CTA -->
    <section class="newsletter-cta">
      <div class="container">
        <div class="cta-content">
          <h2>더 많은 인사이트를 받아보세요</h2>
          <p>주간 뉴스레터로 최신 글과 업계 동향을 놓치지 마세요</p>
          <form class="cta-form">
            <input type="email" placeholder="이메일 주소를 입력하세요" required />
            <button type="submit">무료 구독하기</button>
          </form>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <div class="logo">
              <div class="logo-icon">📝</div>
              <h3>Creative Blog</h3>
            </div>
            <p>아이디어와 인사이트를 나누는 공간입니다</p>
            <div class="social-links">
              <a href="#" class="social-link">Twitter</a>
              <a href="#" class="social-link">LinkedIn</a>
              <a href="#" class="social-link">GitHub</a>
              <a href="#" class="social-link">YouTube</a>
            </div>
          </div>
          <div class="footer-links">
            <div class="footer-column">
              <h4>블로그</h4>
              <a href="#">최신 글</a>
              <a href="#">인기 글</a>
              <a href="#">카테고리</a>
              <a href="#">태그</a>
            </div>
            <div class="footer-column">
              <h4>리소스</h4>
              <a href="#">가이드</a>
              <a href="#">튜토리얼</a>
              <a href="#">도구</a>
              <a href="#">템플릿</a>
            </div>
            <div class="footer-column">
              <h4>회사</h4>
              <a href="#">소개</a>
              <a href="#">팀</a>
              <a href="#">채용</a>
              <a href="#">연락처</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Creative Blog. All rights reserved.</p>
          <div class="footer-legal">
            <a href="#">개인정보처리방침</a>
            <a href="#">이용약관</a>
            <a href="#">쿠키 정책</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'BlogTemplate'
}
</script>

<style scoped>
/* Reset and Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.blog-template {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #1a1a1a;
  background: #ffffff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header */
.header {
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  position: relative;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 2rem;
}

.logo-text h1 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 2px;
}

.logo-text p {
  font-size: 0.875rem;
  color: #6b7280;
}

.nav {
  display: flex;
  gap: 32px;
}

.nav-link {
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #1f2937;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.search-btn {
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.search-btn:hover {
  background-color: #f3f4f6;
}

.subscribe-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.subscribe-btn:hover {
  background: #2563eb;
}

/* Hero Section */
.hero {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-badge {
  display: inline-block;
  background: #3b82f6;
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 20px;
  line-height: 1.2;
}

.hero-description {
  font-size: 1.125rem;
  color: #4b5563;
  margin-bottom: 30px;
  line-height: 1.7;
}

.hero-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
}

.author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: 600;
  color: #1f2937;
}

.post-date {
  font-size: 0.875rem;
  color: #6b7280;
}

.read-time {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 0.875rem;
}

.read-more-btn {
  background: #1f2937;
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.read-more-btn:hover {
  background: #111827;
}

.hero-image {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.hero-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.image-overlay {
  position: absolute;
  top: 20px;
  left: 20px;
}

.category-tag {
  background: rgba(59, 130, 246, 0.9);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

/* Main Content */
.main-content {
  padding: 80px 0;
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 60px;
}

/* Articles Section */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.section-header h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
}

.filter-tabs {
  display: flex;
  gap: 8px;
}

.filter-tab {
  background: none;
  border: 1px solid #d1d5db;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-tab.active,
.filter-tab:hover {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

.articles-grid {
  display: grid;
  gap: 40px;
}

.article-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.article-card.featured {
  grid-column: 1 / -1;
}

.article-image {
  position: relative;
  height: 240px;
  overflow: hidden;
}

.article-card.featured .article-image {
  height: 320px;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.article-card:hover .article-image img {
  transform: scale(1.05);
}

.article-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.article-card:hover .article-overlay {
  opacity: 1;
}

.read-more {
  color: white;
  font-weight: 600;
  font-size: 1.125rem;
}

.article-content {
  padding: 24px;
}

.article-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.category {
  background: #eff6ff;
  color: #1d4ed8;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
}

.date {
  color: #6b7280;
  font-size: 0.875rem;
}

.article-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 12px;
  line-height: 1.4;
}

.article-card.featured .article-title {
  font-size: 1.5rem;
}

.article-excerpt {
  color: #4b5563;
  margin-bottom: 20px;
  line-height: 1.6;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.author-mini {
  display: flex;
  align-items: center;
  gap: 8px;
}

.author-mini img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.author-mini span {
  font-size: 0.875rem;
  color: #6b7280;
}

.article-stats {
  display: flex;
  gap: 16px;
  font-size: 0.875rem;
  color: #6b7280;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 60px;
}

.page-btn {
  background: none;
  border: 1px solid #d1d5db;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.page-btn:hover,
.page-btn.active {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

.page-numbers {
  display: flex;
  gap: 8px;
}

.page-dots {
  padding: 10px 8px;
  color: #6b7280;
}

/* Sidebar */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.sidebar-widget {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.widget-header {
  margin-bottom: 20px;
}

.widget-header h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.widget-header p {
  color: #6b7280;
  font-size: 0.875rem;
}

/* Newsletter Widget */
.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.newsletter-form input {
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.875rem;
}

.newsletter-form button {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.newsletter-form button:hover {
  background: #2563eb;
}

/* Popular Posts */
.popular-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.popular-item {
  display: flex;
  gap: 12px;
}

.popular-item img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.popular-content h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
  line-height: 1.4;
}

.views {
  font-size: 0.75rem;
  color: #6b7280;
}

/* Categories */
.category-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  text-decoration: none;
  color: inherit;
  transition: color 0.2s ease;
}

.category-item:hover {
  color: #3b82f6;
}

.category-count {
  background: #f3f4f6;
  color: #6b7280;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

/* Tags */
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: #f3f4f6;
  color: #374151;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.875rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.tag:hover {
  background: #3b82f6;
  color: white;
}

/* Newsletter CTA */
.newsletter-cta {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.cta-content p {
  font-size: 1.125rem;
  margin-bottom: 32px;
  opacity: 0.9;
}

.cta-form {
  display: flex;
  gap: 16px;
  justify-content: center;
  max-width: 500px;
  margin: 0 auto;
}

.cta-form input {
  flex: 1;
  padding: 16px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
}

.cta-form button {
  background: #1f2937;
  color: white;
  border: none;
  padding: 16px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.cta-form button:hover {
  background: #111827;
}

/* Footer */
.footer {
  background: #1f2937;
  color: #d1d5db;
  padding: 60px 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 60px;
  margin-bottom: 40px;
}

.footer-brand .logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.footer-brand .logo-icon {
  font-size: 2rem;
}

.footer-brand h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
}

.footer-brand p {
  margin-bottom: 24px;
  opacity: 0.8;
}

.social-links {
  display: flex;
  gap: 16px;
}

.social-link {
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.2s ease;
}

.social-link:hover {
  color: white;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.footer-column h4 {
  color: white;
  font-weight: 600;
  margin-bottom: 16px;
}

.footer-column a {
  display: block;
  color: #9ca3af;
  text-decoration: none;
  margin-bottom: 8px;
  transition: color 0.2s ease;
}

.footer-column a:hover {
  color: white;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid #374151;
  font-size: 0.875rem;
}

.footer-legal {
  display: flex;
  gap: 24px;
}

.footer-legal a {
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-legal a:hover {
  color: white;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .section-header {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }
  
  .filter-tabs {
    width: 100%;
    overflow-x: auto;
    justify-content: flex-start;
  }
  
  .articles-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .nav {
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .hero {
    padding: 60px 0;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-meta {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }
  
  .cta-form {
    flex-direction: column;
    gap: 16px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-links {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .container {
    padding: 0 20px;
  }
  
  .section-header h2 {
    font-size: 2.5rem;
  }
  
  .articles-section {
    padding: 40px 0;
  }
  
  .article-card.featured .article-image {
    height: 300px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 16px;
  }
  
  .hero-title {
    font-size: 1.75rem;
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
  
  .article-card.featured .article-image {
    height: 240px;
  }
  
  .article-content {
    padding: 20px;
  }
  
  .article-footer {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  
  .hero {
    padding: 50px 0;
  }
  
  .section {
    padding: 50px 0;
  }
  
  .articles-section {
    padding: 30px 0;
  }
  
  .logo h1 {
    font-size: 1.5rem;
  }
  
  .logo p {
    font-size: 14px;
  }
  
  .nav-link {
    font-size: 14px;
    padding: 8px 12px;
  }
  
  .search-btn, .subscribe-btn {
    padding: 8px 16px;
    font-size: 14px;
  }
}

@media (max-width: 360px) {
  .hero-title {
    font-size: 1.5rem;
  }
  
  .section-header h2 {
    font-size: 1.75rem;
  }
  
  .hero {
    padding: 40px 0;
  }
  
  .section {
    padding: 40px 0;
  }
  
  .container {
    padding: 0 12px;
  }
  
  .logo h1 {
    font-size: 1.25rem;
  }
  
  .nav-link {
    font-size: 13px;
    padding: 6px 10px;
  }
}
</style>


