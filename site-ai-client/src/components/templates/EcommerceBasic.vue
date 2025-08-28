<template>
  <div class="ecommerce-template">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <div class="header-top">
          <div class="announcement">
            🎉 신규 가입 시 10% 할인 + 무료 배송! 지금 바로 시작하세요
          </div>
        </div>
        <div class="header-main">
          <div class="logo">
            <div class="logo-icon">🛍️</div>
            <div class="logo-text">
              <h1>StyleStore</h1>
              <p>당신의 스타일을 완성하는 온라인 쇼핑몰</p>
            </div>
          </div>
          <div class="search-bar">
            <input type="text" placeholder="상품을 검색해보세요..." />
            <button class="search-btn">🔍</button>
          </div>
          <div class="header-actions">
            <button class="action-btn">
              <span class="icon">👤</span>
              <span class="text">로그인</span>
            </button>
            <button class="action-btn">
              <span class="icon">❤️</span>
              <span class="text">찜</span>
            </button>
            <button class="action-btn cart">
              <span class="icon">🛒</span>
              <span class="text">장바구니</span>
              <span class="cart-count">3</span>
            </button>
          </div>
        </div>
        <nav class="main-nav">
          <a href="#home" class="nav-link">홈</a>
          <a href="#new" class="nav-link">신상품</a>
          <a href="#women" class="nav-link">여성의류</a>
          <a href="#men" class="nav-link">남성의류</a>
          <a href="#shoes" class="nav-link">신발</a>
          <a href="#bags" class="nav-link">가방</a>
          <a href="#accessories" class="nav-link">액세서리</a>
          <a href="#sale" class="nav-link sale">SALE</a>
        </nav>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <span class="hero-badge">New Collection</span>
            <h2 class="hero-title">2024 봄/여름 컬렉션</h2>
            <p class="hero-description">
              트렌디한 디자인과 최고 품질의 소재로 만든 
              새로운 시즌 컬렉션을 만나보세요
            </p>
            <div class="hero-cta">
              <button class="btn btn-primary">지금 쇼핑하기</button>
              <button class="btn btn-outline">컬렉션 보기</button>
            </div>
            <div class="hero-features">
              <div class="feature">
                <span class="feature-icon">🚚</span>
                <span>무료 배송</span>
              </div>
              <div class="feature">
                <span class="feature-icon">🔄</span>
                <span>30일 환불</span>
              </div>
              <div class="feature">
                <span class="feature-icon">🔒</span>
                <span>안전 결제</span>
              </div>
            </div>
          </div>
          <div class="hero-image">
            <img src="http://v1api.gosky.kr/file/files/test_backimage1_1c232094-aed4-4e49-b5c8-b6078e718eb6.jpg" alt="Spring Collection" />
            <div class="hero-overlay">
              <div class="discount-badge">최대 50% OFF</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="categories">
      <div class="container">
        <div class="section-header">
          <h2>카테고리별 쇼핑</h2>
          <p>원하는 카테고리를 선택하여 쇼핑하세요</p>
        </div>
        <div class="categories-grid">
          <div class="category-card">
            <div class="category-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage2_ea4cfa7d-b40d-4473-be70-db0b750da3cf.jpg" alt="Women's Fashion" />
            </div>
            <div class="category-content">
              <h3>여성의류</h3>
              <p>트렌디한 여성 패션</p>
              <span class="product-count">150+ 상품</span>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage3_2fc5c4ea-f4bc-41c1-8132-6186275f79fd.jpg" alt="Men's Fashion" />
            </div>
            <div class="category-content">
              <h3>남성의류</h3>
              <p>세련된 남성 패션</p>
              <span class="product-count">120+ 상품</span>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage1_1c232094-aed4-4e49-b5c8-b6078e718eb6.jpg" alt="Shoes" />
            </div>
            <div class="category-content">
              <h3>신발</h3>
              <p>편안하고 스타일리시한</p>
              <span class="product-count">80+ 상품</span>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage2_ea4cfa7d-b40d-4473-be70-db0b750da3cf.jpg" alt="Accessories" />
            </div>
            <div class="category-content">
              <h3>액세서리</h3>
              <p>완벽한 마무리를 위한</p>
              <span class="product-count">60+ 상품</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products">
      <div class="container">
        <div class="section-header">
          <h2>인기 상품</h2>
          <p>고객들이 가장 많이 찾는 베스트 상품들</p>
        </div>
        <div class="products-grid">
          <div class="product-card">
            <div class="product-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage1_1c232094-aed4-4e49-b5c8-b6078e718eb6.jpg" alt="Product 1" />
              <div class="product-overlay">
                <button class="quick-view">👁️ 빠른보기</button>
                <button class="add-to-cart">🛒 장바구니</button>
              </div>
              <div class="product-badges">
                <span class="badge new">NEW</span>
                <span class="badge sale">-20%</span>
              </div>
            </div>
            <div class="product-content">
              <div class="product-category">여성의류</div>
              <h3 class="product-title">베이직 티셔츠</h3>
              <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐⭐</span>
                <span class="review-count">(128)</span>
              </div>
              <div class="product-price">
                <span class="current-price">₩29,000</span>
                <span class="original-price">₩36,000</span>
              </div>
              <div class="product-actions">
                <button class="wishlist-btn">❤️</button>
                <button class="compare-btn">⚖️</button>
              </div>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage2_ea4cfa7d-b40d-4473-be70-db0b750da3cf.jpg" alt="Product 2" />
              <div class="product-overlay">
                <button class="quick-view">👁️ 빠른보기</button>
                <button class="add-to-cart">🛒 장바구니</button>
              </div>
              <div class="product-badges">
                <span class="badge hot">HOT</span>
              </div>
            </div>
            <div class="product-content">
              <div class="product-category">남성의류</div>
              <h3 class="product-title">데님 자켓</h3>
              <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐⭐</span>
                <span class="review-count">(95)</span>
              </div>
              <div class="product-price">
                <span class="current-price">₩89,000</span>
              </div>
              <div class="product-actions">
                <button class="wishlist-btn">❤️</button>
                <button class="compare-btn">⚖️</button>
              </div>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage3_2fc5c4ea-f4bc-41c1-8132-6186275f79fd.jpg" alt="Product 3" />
              <div class="product-overlay">
                <button class="quick-view">👁️ 빠른보기</button>
                <button class="add-to-cart">🛒 장바구니</button>
              </div>
              <div class="product-badges">
                <span class="badge sale">-30%</span>
              </div>
            </div>
            <div class="product-content">
              <div class="product-category">신발</div>
              <h3 class="product-title">스니커즈</h3>
              <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐☆</span>
                <span class="review-count">(76)</span>
              </div>
              <div class="product-price">
                <span class="current-price">₩63,000</span>
                <span class="original-price">₩90,000</span>
              </div>
              <div class="product-actions">
                <button class="wishlist-btn">❤️</button>
                <button class="compare-btn">⚖️</button>
              </div>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage1_1c232094-aed4-4e49-b5c8-b6078e718eb6.jpg" alt="Product 4" />
              <div class="product-overlay">
                <button class="quick-view">👁️ 빠른보기</button>
                <button class="add-to-cart">🛒 장바구니</button>
              </div>
              <div class="product-badges">
                <span class="badge best">BEST</span>
              </div>
            </div>
            <div class="product-content">
              <div class="product-category">액세서리</div>
              <h3 class="product-title">가죽 백팩</h3>
              <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐⭐</span>
                <span class="review-count">(203)</span>
              </div>
              <div class="product-price">
                <span class="current-price">₩129,000</span>
              </div>
              <div class="product-actions">
                <button class="wishlist-btn">❤️</button>
                <button class="compare-btn">⚖️</button>
              </div>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage2_ea4cfa7d-b40d-4473-be70-db0b750da3cf.jpg" alt="Product 5" />
              <div class="product-overlay">
                <button class="quick-view">👁️ 빠른보기</button>
                <button class="add-to-cart">🛒 장바구니</button>
              </div>
              <div class="product-badges">
                <span class="badge sale">-15%</span>
              </div>
            </div>
            <div class="product-content">
              <div class="product-category">여성의류</div>
              <h3 class="product-title">원피스</h3>
              <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐☆</span>
                <span class="review-count">(67)</span>
              </div>
              <div class="product-price">
                <span class="current-price">₩76,500</span>
                <span class="original-price">₩90,000</span>
              </div>
              <div class="product-actions">
                <button class="wishlist-btn">❤️</button>
                <button class="compare-btn">⚖️</button>
              </div>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="http://v1api.gosky.kr/file/files/test_backimage3_2fc5c4ea-f4bc-41c1-8132-6186275f79fd.jpg" alt="Product 6" />
              <div class="product-overlay">
                <button class="quick-view">👁️ 빠른보기</button>
                <button class="add-to-cart">🛒 장바구니</button>
              </div>
              <div class="product-badges">
                <span class="badge new">NEW</span>
              </div>
            </div>
            <div class="product-content">
              <div class="product-category">남성의류</div>
              <h3 class="product-title">폴로 셔츠</h3>
              <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐⭐</span>
                <span class="review-count">(89)</span>
              </div>
              <div class="product-price">
                <span class="current-price">₩45,000</span>
              </div>
              <div class="product-actions">
                <button class="wishlist-btn">❤️</button>
                <button class="compare-btn">⚖️</button>
              </div>
            </div>
          </div>
        </div>
        <div class="view-more">
          <button class="btn btn-outline">더 많은 상품 보기</button>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter-content">
          <div class="newsletter-text">
            <h2>특별한 혜택을 놓치지 마세요!</h2>
            <p>신상품 출시, 할인 정보, 스타일 팁을 이메일로 받아보세요</p>
            <div class="newsletter-benefits">
              <span>🎁 신규 가입 시 5,000원 할인쿠폰</span>
              <span>📱 모바일 앱 전용 특가 알림</span>
              <span>🎯 개인 맞춤 상품 추천</span>
            </div>
          </div>
          <form class="newsletter-form">
            <div class="form-group">
              <input type="email" placeholder="이메일 주소를 입력하세요" required />
              <button type="submit">구독하기</button>
            </div>
            <div class="form-checkbox">
              <input type="checkbox" id="agree" required />
              <label for="agree">개인정보 수집 및 이용에 동의합니다</label>
            </div>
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
              <div class="logo-icon">🛍️</div>
              <h3>StyleStore</h3>
            </div>
            <p>당신의 스타일을 완성하는 온라인 쇼핑몰입니다</p>
            <div class="social-links">
              <a href="#" class="social-link">Instagram</a>
              <a href="#" class="social-link">Facebook</a>
              <a href="#" class="social-link">YouTube</a>
              <a href="#" class="social-link">Blog</a>
            </div>
          </div>
          <div class="footer-links">
            <div class="footer-column">
              <h4>쇼핑</h4>
              <a href="#">신상품</a>
              <a href="#">베스트</a>
              <a href="#">세일</a>
              <a href="#">브랜드</a>
            </div>
            <div class="footer-column">
              <h4>고객지원</h4>
              <a href="#">주문조회</a>
              <a href="#">배송안내</a>
              <a href="#">반품/교환</a>
              <a href="#">자주묻는질문</a>
            </div>
            <div class="footer-column">
              <h4>회사정보</h4>
              <a href="#">회사소개</a>
              <a href="#">매장안내</a>
              <a href="#">채용정보</a>
              <a href="#">제휴문의</a>
            </div>
            <div class="footer-column">
              <h4>고객센터</h4>
              <div class="contact-info">
                <p>📞 1588-1234</p>
                <p>📧 help@stylestore.com</p>
                <p>⏰ 평일 09:00-18:00</p>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-legal">
            <a href="#">개인정보처리방침</a>
            <a href="#">이용약관</a>
            <a href="#">전자상거래법</a>
          </div>
          <div class="payment-methods">
            <span>결제수단:</span>
            <span>💳 신용카드</span>
            <span>📱 간편결제</span>
            <span>🏦 계좌이체</span>
          </div>
        </div>
        <div class="footer-copyright">
          <p>&copy; 2024 StyleStore. All rights reserved.</p>
          <p>사업자등록번호: 123-45-67890 | 대표: 홍길동 | 주소: 서울특별시 강남구 테헤란로 123</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'EcommerceBasic'
}
</script>

<style scoped>
/* Reset and Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.ecommerce-template {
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

.header-top {
  background: #3b82f6;
  color: white;
  text-align: center;
  padding: 8px 0;
  font-size: 0.875rem;
  font-weight: 500;
}

.header-main {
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

.search-bar {
  display: flex;
  flex: 1;
  max-width: 400px;
  margin: 0 40px;
}

.search-bar input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px 0 0 8px;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s ease;
}

.search-bar input:focus {
  border-color: #3b82f6;
}

.search-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 16px;
  border-radius: 0 8px 8px 0;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.search-btn:hover {
  background: #2563eb;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.action-btn:hover {
  background-color: #f3f4f6;
}

.action-btn .icon {
  font-size: 1.25rem;
}

.action-btn .text {
  font-size: 0.75rem;
  color: #6b7280;
}

.action-btn.cart {
  position: relative;
}

.cart-count {
  position: absolute;
  top: 0;
  right: 0;
  background: #ef4444;
  color: white;
  font-size: 0.75rem;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.main-nav {
  display: flex;
  gap: 32px;
  padding: 16px 0;
  border-top: 1px solid #f3f4f6;
}

.nav-link {
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  transition: color 0.2s ease;
  position: relative;
}

.nav-link:hover {
  color: #3b82f6;
}

.nav-link.sale {
  color: #ef4444;
  font-weight: 600;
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
  background: #ef4444;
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

.hero-cta {
  display: flex;
  gap: 16px;
  margin-bottom: 30px;
}

.btn {
  padding: 14px 28px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.btn-outline {
  background: transparent;
  color: #3b82f6;
  border: 2px solid #3b82f6;
}

.btn-outline:hover {
  background: #3b82f6;
  color: white;
}

.hero-features {
  display: flex;
  gap: 24px;
}

.feature {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 0.875rem;
}

.feature-icon {
  font-size: 1.25rem;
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

.hero-overlay {
  position: absolute;
  top: 20px;
  right: 20px;
}

.discount-badge {
  background: #ef4444;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.875rem;
}

/* Categories Section */
.categories {
  padding: 80px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-header h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 16px;
}

.section-header p {
  font-size: 1.125rem;
  color: #6b7280;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.category-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.category-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.category-image {
  height: 200px;
  overflow: hidden;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.category-card:hover .category-image img {
  transform: scale(1.05);
}

.category-content {
  padding: 24px;
  text-align: center;
}

.category-content h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.category-content p {
  color: #6b7280;
  margin-bottom: 12px;
}

.product-count {
  background: #eff6ff;
  color: #1d4ed8;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
}

/* Featured Products */
.featured-products {
  padding: 80px 0;
  background: #f9fafb;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.product-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.product-image {
  position: relative;
  height: 280px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.quick-view,
.add-to-cart {
  background: white;
  color: #1f2937;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quick-view:hover,
.add-to-cart:hover {
  background: #3b82f6;
  color: white;
}

.product-badges {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  color: white;
}

.badge.new {
  background: #10b981;
}

.badge.sale {
  background: #ef4444;
}

.badge.hot {
  background: #f59e0b;
}

.badge.best {
  background: #8b5cf6;
}

.product-content {
  padding: 20px;
}

.product-category {
  color: #6b7280;
  font-size: 0.875rem;
  margin-bottom: 8px;
}

.product-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.stars {
  color: #f59e0b;
}

.review-count {
  color: #6b7280;
  font-size: 0.875rem;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.current-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
}

.original-price {
  color: #9ca3af;
  text-decoration: line-through;
  font-size: 1rem;
}

.product-actions {
  display: flex;
  gap: 12px;
}

.wishlist-btn,
.compare-btn {
  background: #f3f4f6;
  border: none;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.wishlist-btn:hover,
.compare-btn:hover {
  background: #e5e7eb;
}

.view-more {
  text-align: center;
}

/* Newsletter Section */
.newsletter {
  padding: 80px 0;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
}

.newsletter-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.newsletter-text h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.newsletter-text p {
  font-size: 1.125rem;
  margin-bottom: 24px;
  opacity: 0.9;
}

.newsletter-benefits {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.newsletter-benefits span {
  font-size: 0.875rem;
  opacity: 0.9;
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  gap: 12px;
}

.form-group input {
  flex: 1;
  padding: 16px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
}

.form-group button {
  background: #1f2937;
  color: white;
  border: none;
  padding: 16px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.form-group button:hover {
  background: #111827;
}

.form-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  opacity: 0.9;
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
  grid-template-columns: repeat(4, 1fr);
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

.contact-info p {
  margin-bottom: 8px;
  font-size: 0.875rem;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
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

.payment-methods {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #374151;
  font-size: 0.875rem;
  opacity: 0.6;
}

.footer-copyright p {
  margin-bottom: 8px;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .newsletter-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 30px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }
  
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-main {
    flex-direction: column;
    gap: 20px;
  }
  
  .search-bar {
    margin: 0;
    max-width: 100%;
  }
  
  .main-nav {
    gap: 20px;
    overflow-x: auto;
    padding: 16px 0;
    justify-content: center;
  }
  
  .hero {
    padding: 60px 0;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-features {
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }
  
  .categories-grid {
    grid-template-columns: 1fr;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .payment-methods {
    flex-direction: column;
    gap: 8px;
    align-items: center;
  }
  
  .container {
    padding: 0 20px;
  }
  
  .section-header h2 {
    font-size: 2.5rem;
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
  
  .form-group {
    flex-direction: column;
    gap: 16px;
  }
  
  .form-group button {
    width: 100%;
  }
  
  .hero {
    padding: 50px 0;
  }
  
  .section {
    padding: 50px 0;
  }
  
  .header-top {
    padding: 8px 0;
  }
  
  .announcement {
    font-size: 14px;
    padding: 8px 16px;
  }
  
  .logo-text h1 {
    font-size: 1.5rem;
  }
  
  .logo-text p {
    font-size: 14px;
  }
  
  .search-bar input {
    font-size: 14px;
    padding: 10px 16px;
  }
  
  .search-btn {
    padding: 10px 16px;
  }
  
  .action-btn {
    padding: 8px 12px;
    font-size: 14px;
  }
  
  .main-nav {
    gap: 16px;
    padding: 12px 0;
  }
  
  .nav-link {
    font-size: 14px;
    padding: 8px 12px;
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
  
  .logo-text h1 {
    font-size: 1.25rem;
  }
  
  .nav-link {
    font-size: 13px;
    padding: 6px 10px;
  }
}
</style>


