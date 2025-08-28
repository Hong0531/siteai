// 템플릿 ID → 초기 HTML 매핑
// TODO: 서버 API 연동 시 서버에서 초기 HTML을 내려받도록 전환

export const TEMPLATE_HTML_MAP: Record<number, string> = {
  1: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>미니멀 포트폴리오</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.5; color: #2c3e50; background: #fff; font-weight: 300; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    /* Header */
    .header { background: #fff; border-bottom: 1px solid #ecf0f1; position: sticky; top: 0; z-index: 100; }
    .header .container { display: flex; justify-content: space-between; align-items: center; padding: 24px 20px; }
    .logo { font-size: 20px; font-weight: 400; color: #2c3e50; letter-spacing: 1px; }
    .nav { display: flex; gap: 32px; }
    .nav a { text-decoration: none; color: #7f8c8d; font-weight: 300; font-size: 14px; letter-spacing: 0.5px; transition: color 0.2s ease; }
    .nav a:hover { color: #2c3e50; }
    
    /* About Section */
    .about { padding: 120px 0; text-align: center; }
    .title { font-size: 42px; font-weight: 300; color: #2c3e50; margin-bottom: 24px; line-height: 1.3; }
    .highlight { color: #3498db; font-weight: 400; }
    .description { font-size: 18px; color: #7f8c8d; max-width: 580px; margin: 0 auto 48px; line-height: 1.6; }
    .skills { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .skill { background: #f8f9fa; color: #5a6c7d; padding: 6px 14px; border-radius: 16px; font-size: 13px; font-weight: 300; border: 1px solid #ecf0f1; }
    
    /* Projects Section */
    .projects { padding: 100px 0; background: #f9fafb; }
    .section-title { font-size: 36px; font-weight: 700; color: #1f2937; text-align: center; margin-bottom: 60px; }
    .project-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; }
    .project-card { background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .project-card:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); }
    .project-image { width: 100%; height: 200px; overflow: hidden; }
    .project-image img { width: 100%; height: 100%; object-fit: cover; }
    .project-content { padding: 24px; }
    .project-content h3 { font-size: 20px; font-weight: 600; color: #1f2937; margin-bottom: 12px; }
    .project-content p { color: #6b7280; margin-bottom: 20px; line-height: 1.5; }
    .project-tags { display: flex; gap: 8px; flex-wrap: wrap; }
    .project-tags span { background: #eff6ff; color: #1d4ed8; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500; }
    
    /* Contact Section */
    .contact { padding: 100px 0; }
    .contact-content { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
    .contact-info { display: flex; flex-direction: column; gap: 24px; }
    .contact-item { display: flex; flex-direction: column; gap: 8px; }
    .contact-label { font-size: 14px; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; }
    .contact-value { font-size: 18px; color: #1f2937; font-weight: 500; }
    .social-links { display: flex; flex-direction: column; gap: 16px; }
    .social-link { text-decoration: none; color: #3b82f6; font-weight: 500; font-size: 16px; transition: color 0.2s ease; }
    .social-link:hover { color: #1d4ed8; }
    
    /* Footer */
    .footer { background: #1f2937; color: #9ca3af; text-align: center; padding: 40px 0; }
    .footer p { font-size: 14px; }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .container { padding: 0 16px; }
      .title { font-size: 36px; }
      .section-title { font-size: 28px; }
      .about, .projects, .contact { padding: 60px 0; }
      .contact-content { grid-template-columns: 1fr; gap: 40px; }
      .project-grid { grid-template-columns: 1fr; }
      .nav { gap: 20px; }
    }
    @media (max-width: 480px) {
      .title { font-size: 28px; }
      .description { font-size: 16px; }
      .header .container { padding: 16px; }
      .about, .projects, .contact { padding: 40px 0; }
    }
  </style>
</head>
<body>
  <div class="portfolio">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <div class="logo">Portfolio</div>
        <nav class="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>

    <!-- About Section -->
    <section id="about" class="about">
      <div class="container">
        <h1 class="title">안녕하세요, 저는 <span class="highlight">개발자</span>입니다</h1>
        <p class="description">
          사용자 경험을 중시하며, 깔끔하고 효율적인 코드를 작성하는 것을 좋아합니다.
          새로운 기술을 배우고 적용하는 것에 열정을 가지고 있습니다.
        </p>
        <div class="skills">
          <span class="skill">HTML/CSS</span>
          <span class="skill">JavaScript</span>
          <span class="skill">Vue.js</span>
          <span class="skill">Node.js</span>
        </div>
      </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="projects">
      <div class="container">
        <h2 class="section-title">프로젝트</h2>
        <div class="project-grid">
          <div class="project-card">
            <div class="project-image">
              <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Project+1" alt="Project 1" />
            </div>
            <div class="project-content">
              <h3>웹 애플리케이션</h3>
              <p>사용자 친화적인 인터페이스를 가진 모던 웹 애플리케이션</p>
              <div class="project-tags">
                <span>Vue.js</span>
                <span>Node.js</span>
              </div>
            </div>
          </div>
          
          <div class="project-card">
            <div class="project-image">
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Project+2" alt="Project 2" />
            </div>
            <div class="project-content">
              <h3>모바일 앱</h3>
              <p>반응형 디자인과 직관적인 사용자 경험을 제공하는 앱</p>
              <div class="project-tags">
                <span>React Native</span>
                <span>Firebase</span>
              </div>
            </div>
          </div>
          
          <div class="project-card">
            <div class="project-image">
              <img src="https://via.placeholder.com/400x300/F5A623/FFFFFF?text=Project+3" alt="Project 3" />
            </div>
            <div class="project-content">
              <h3>데이터 시각화</h3>
              <p>복잡한 데이터를 이해하기 쉽게 표현하는 대시보드</p>
              <div class="project-tags">
                <span>D3.js</span>
                <span>Python</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
      <div class="container">
        <h2 class="section-title">연락처</h2>
        <div class="contact-content">
          <div class="contact-info">
            <div class="contact-item">
              <span class="contact-label">이메일</span>
              <span class="contact-value">hello@example.com</span>
            </div>
            <div class="contact-item">
              <span class="contact-label">전화번호</span>
              <span class="contact-value">010-1234-5678</span>
            </div>
            <div class="contact-item">
              <span class="contact-label">위치</span>
              <span class="contact-value">서울, 대한민국</span>
            </div>
          </div>
          <div class="social-links">
            <a href="#" class="social-link">GitHub</a>
            <a href="#" class="social-link">LinkedIn</a>
            <a href="#" class="social-link">Twitter</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 Portfolio. All rights reserved.</p>
      </div>
    </footer>
  </div>
</body>
</html>`,
     2: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>크리에이티브 포트폴리오</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; background: #ffffff; overflow-x: hidden; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    /* Hero Section */
    .hero { position: relative; min-height: 100vh; display: flex; align-items: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); overflow: hidden; }
    .hero-background { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; }
    .floating-shapes { position: absolute; width: 100%; height: 100%; }
    .shape { position: absolute; border-radius: 50%; background: rgba(255, 255, 255, 0.1); animation: float 6s ease-in-out infinite; }
    .shape-1 { width: 80px; height: 80px; top: 20%; left: 10%; animation-delay: 0s; }
    .shape-2 { width: 120px; height: 120px; top: 60%; right: 15%; animation-delay: 2s; }
    .shape-3 { width: 60px; height: 60px; bottom: 20%; left: 20%; animation-delay: 4s; }
    .shape-4 { width: 100px; height: 100px; top: 30%; right: 30%; animation-delay: 1s; }
    @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(180deg); } }
    
    .hero-content { position: relative; z-index: 2; width: 100%; }
    .hero-content .container { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .hero-title { font-size: 4rem; font-weight: 800; color: #ffffff; margin-bottom: 20px; line-height: 1.1; }
    .title-line { display: block; transform: translateX(-100px); opacity: 0; animation: slideInLeft 1s ease-out forwards; }
    .title-line:nth-child(2) { animation-delay: 0.3s; }
    @keyframes slideInLeft { to { transform: translateX(0); opacity: 1; } }
    
    .hero-subtitle { font-size: 1.25rem; color: rgba(255, 255, 255, 0.9); margin-bottom: 40px; animation: fadeInUp 1s ease-out 0.6s both; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    
    .hero-cta { display: flex; gap: 20px; animation: fadeInUp 1s ease-out 0.9s both; }
    .btn { padding: 15px 30px; border: none; border-radius: 50px; font-size: 1rem; font-weight: 600; text-decoration: none; cursor: pointer; transition: all 0.3s ease; display: inline-block; }
    .btn-primary { background: #ffffff; color: #667eea; }
    .btn-primary:hover { background: #f8f9fa; transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); }
    .btn-outline { background: transparent; color: #ffffff; border: 2px solid #ffffff; }
    .btn-outline:hover { background: #ffffff; color: #667eea; transform: translateY(-2px); }
    
    /* Hero Visual */
    .hero-visual { position: relative; }
    .visual-container { position: relative; height: 400px; }
    .floating-card { position: absolute; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-radius: 20px; padding: 20px; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); animation: floatCard 4s ease-in-out infinite; }
    .card-1 { top: 0; left: 0; animation-delay: 0s; }
    .card-2 { top: 50%; right: 0; animation-delay: 1s; }
    .card-3 { bottom: 0; left: 20%; animation-delay: 2s; }
    @keyframes floatCard { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(5deg); } }
    .card-content { text-align: center; }
    .card-icon { font-size: 2rem; margin-bottom: 10px; }
    .card-content h3 { font-size: 0.9rem; font-weight: 600; color: #1a1a1a; }
    
    /* About Section */
    .about { padding: 120px 0; background: #f8f9fa; }
    .section-header { text-align: center; margin-bottom: 80px; }
    .section-title { font-size: 3rem; font-weight: 700; color: #1a1a1a; margin-bottom: 20px; }
    .section-subtitle { font-size: 1.25rem; color: #666; }
    .about-content { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
    .about-description { font-size: 1.1rem; color: #444; margin-bottom: 40px; line-height: 1.8; }
    .skills-grid { display: grid; gap: 30px; }
    .skill-item { display: flex; align-items: center; gap: 20px; padding: 20px; background: #ffffff; border-radius: 15px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08); transition: transform 0.3s ease; }
    .skill-item:hover { transform: translateY(-5px); }
    .skill-icon { font-size: 2rem; width: 60px; height: 60px; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; }
    .skill-item h4 { font-size: 1.1rem; font-weight: 600; color: #1a1a1a; margin-bottom: 5px; }
    .skill-item p { color: #666; font-size: 0.9rem; }
    
    /* About Visual */
    .about-visual { position: relative; }
    .profile-image { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15); }
    .profile-image img { width: 100%; height: 400px; object-fit: cover; }
    .image-overlay { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0, 0, 0, 0.8)); color: white; padding: 40px 20px 20px; text-align: center; }
    .overlay-content h3 { font-size: 2rem; font-weight: 700; margin-bottom: 5px; }
    .overlay-content p { font-size: 0.9rem; opacity: 0.9; }
    
    /* Projects Section */
    .projects { padding: 120px 0; background: #ffffff; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 40px; }
    .project-card { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1); transition: transform 0.3s ease; }
    .project-card:hover { transform: translateY(-10px); }
    .project-image { position: relative; height: 300px; overflow: hidden; }
    .project-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
    .project-card:hover .project-image img { transform: scale(1.1); }
    .project-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(102, 126, 234, 0.9); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s ease; }
    .project-card:hover .project-overlay { opacity: 1; }
    .overlay-content { text-align: center; color: white; padding: 20px; }
    .overlay-content h3 { font-size: 1.5rem; font-weight: 600; margin-bottom: 10px; }
    .overlay-content p { margin-bottom: 20px; opacity: 0.9; }
    .project-tags { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    .project-tags span { background: rgba(255, 255, 255, 0.2); color: white; padding: 5px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 500; }
    
    /* Contact Section */
    .contact { padding: 120px 0; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; }
    .contact-content { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
    .contact-title { font-size: 2.5rem; font-weight: 700; margin-bottom: 20px; }
    .contact-description { font-size: 1.1rem; margin-bottom: 40px; opacity: 0.9; }
    .contact-details { display: grid; gap: 30px; }
    .contact-item { display: flex; align-items: center; gap: 20px; }
    .contact-icon { font-size: 1.5rem; width: 50px; height: 50px; background: rgba(255, 255, 255, 0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; }
    .contact-item h4 { font-size: 1.1rem; font-weight: 600; margin-bottom: 5px; }
    .contact-item p { opacity: 0.9; }
    
    /* Contact Form */
    .contact-form { background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); padding: 40px; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.2); }
    .form-group { margin-bottom: 20px; }
    .form-group input, .form-group textarea { width: 100%; padding: 15px; border: none; border-radius: 10px; background: rgba(255, 255, 255, 0.9); color: #1a1a1a; font-size: 1rem; }
    .form-group input:focus, .form-group textarea:focus { outline: none; background: white; }
    .contact-form .btn { width: 100%; background: white; color: #f5576c; }
    .contact-form .btn:hover { background: #f8f9fa; }
    
    /* Footer */
    .footer { background: #1a1a1a; color: white; padding: 60px 0 20px; }
    .footer-content { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 40px; margin-bottom: 40px; }
    .footer-brand h3 { font-size: 1.5rem; font-weight: 700; margin-bottom: 15px; }
    .footer-brand p { opacity: 0.8; }
    .footer-links { display: flex; flex-direction: column; gap: 15px; }
    .footer-links a { color: white; text-decoration: none; opacity: 0.8; transition: opacity 0.3s ease; }
    .footer-links a:hover { opacity: 1; }
    .footer-social { display: flex; flex-direction: column; gap: 15px; }
    .social-link { color: white; text-decoration: none; opacity: 0.8; transition: opacity 0.3s ease; }
    .social-link:hover { opacity: 1; }
    .footer-bottom { text-align: center; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1); opacity: 0.6; }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .hero-content .container { grid-template-columns: 1fr; text-align: center; }
      .hero-title { font-size: 3rem; }
      .about-content { grid-template-columns: 1fr; gap: 40px; }
      .contact-content { grid-template-columns: 1fr; gap: 40px; }
      .footer-content { grid-template-columns: 1fr; text-align: center; }
      .hero-cta { justify-content: center; }
      .visual-container { height: 300px; }
      .floating-card { padding: 15px; }
      .card-content h3 { font-size: 0.8rem; }
    }
    @media (max-width: 480px) {
      .hero-title { font-size: 2.5rem; }
      .section-title { font-size: 2rem; }
      .btn { padding: 12px 24px; font-size: 0.9rem; }
      .projects-grid { grid-template-columns: 1fr; }
      .contact-form { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="creative-portfolio">
    <!-- Hero Section with Parallax -->
    <section class="hero">
      <div class="hero-background">
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="container">
          <div class="hero-text">
            <h1 class="hero-title">
              <span class="title-line">Creative</span>
              <span class="title-line">Portfolio</span>
            </h1>
            <p class="hero-subtitle">아이디어를 시각적 경험으로 만드는 크리에이터</p>
            <div class="hero-cta">
              <button class="btn btn-primary">프로젝트 보기</button>
              <button class="btn btn-outline">연락하기</button>
            </div>
          </div>
          <div class="hero-visual">
            <div class="visual-container">
              <div class="floating-card card-1">
                <div class="card-content">
                  <div class="card-icon">🎨</div>
                  <h3>UI/UX Design</h3>
                </div>
              </div>
              <div class="floating-card card-2">
                <div class="card-content">
                  <div class="card-icon">💻</div>
                  <h3>Web Development</h3>
                </div>
              </div>
              <div class="floating-card card-3">
                <div class="card-content">
                  <div class="card-icon">📱</div>
                  <h3>Mobile App</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">About Me</h2>
          <p class="section-subtitle">창의성과 기술의 조화를 추구하는 디자이너</p>
        </div>
        <div class="about-content">
          <div class="about-text">
            <p class="about-description">
              사용자 경험을 중심으로 한 디자인과 개발을 통해 의미 있는 디지털 경험을 만들어갑니다. 
              새로운 기술과 트렌드를 탐구하며, 항상 창의적인 솔루션을 찾아내는 것을 즐깁니다.
            </p>
            <div class="skills-grid">
              <div class="skill-item">
                <div class="skill-icon">🎯</div>
                <h4>UI/UX Design</h4>
                <p>사용자 중심의 직관적인 인터페이스</p>
              </div>
              <div class="skill-item">
                <div class="skill-icon">⚡</div>
                <h4>Frontend Dev</h4>
                <p>모던 웹 기술을 활용한 개발</p>
              </div>
              <div class="skill-item">
                <div class="skill-icon">🚀</div>
                <h4>Creative Direction</h4>
                <p>브랜드 아이덴티티와 비전 제시</p>
              </div>
            </div>
          </div>
          <div class="about-visual">
            <div class="profile-image">
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Profile" alt="Profile" />
              <div class="image-overlay">
                <div class="overlay-content">
                  <h3>5+ Years</h3>
                  <p>of Creative Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Projects Section -->
    <section class="projects">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Featured Projects</h2>
          <p class="section-subtitle">창의성과 기술이 만난 프로젝트들</p>
        </div>
        <div class="projects-grid">
          <div class="project-card project-1">
            <div class="project-image">
              <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Project+1" alt="Project 1" />
              <div class="project-overlay">
                <div class="overlay-content">
                  <h3>E-commerce Platform</h3>
                  <p>모던하고 직관적인 쇼핑 경험</p>
                  <div class="project-tags">
                    <span>React</span>
                    <span>Node.js</span>
                    <span>MongoDB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="project-card project-2">
            <div class="project-image">
              <img src="https://via.placeholder.com/400x300/F5A623/FFFFFF?text=Project+2" alt="Project 2" />
              <div class="project-overlay">
                <div class="overlay-content">
                  <h3>Creative Agency Website</h3>
                  <p>창의적인 브랜딩과 인터랙션</p>
                  <div class="project-tags">
                    <span>Vue.js</span>
                    <span>GSAP</span>
                    <span>Three.js</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="project-card project-3">
            <div class="project-image">
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Project+3" alt="Project 3" />
              <div class="project-overlay">
                <div class="overlay-content">
                  <h3>Mobile App Design</h3>
                  <p>사용자 친화적인 모바일 경험</p>
                  <div class="project-tags">
                    <span>Figma</span>
                    <span>Prototyping</span>
                    <span>User Research</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact">
      <div class="container">
        <div class="contact-content">
          <div class="contact-info">
            <h2 class="contact-title">Let's Create Something Amazing Together</h2>
            <p class="contact-description">
              새로운 프로젝트나 협업에 대해 이야기해보고 싶으시다면 언제든 연락주세요.
            </p>
            <div class="contact-details">
              <div class="contact-item">
                <div class="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>hello@creativeportfolio.com</p>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">📱</div>
                <div>
                  <h4>Phone</h4>
                  <p>+82 10-1234-5678</p>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Seoul, South Korea</p>
                </div>
              </div>
            </div>
          </div>
          <div class="contact-form">
            <form>
              <div class="form-group">
                <input type="text" placeholder="이름" required />
              </div>
              <div class="form-group">
                <input type="email" placeholder="이메일" required />
              </div>
              <div class="form-group">
                <textarea placeholder="프로젝트에 대해 이야기해주세요" rows="5" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary">메시지 보내기</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <h3>Creative Portfolio</h3>
            <p>창의성과 혁신을 추구하는 디자이너</p>
          </div>
          <div class="footer-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div class="footer-social">
            <a href="#" class="social-link">Behance</a>
            <a href="#" class="social-link">Dribbble</a>
            <a href="#" class="social-link">LinkedIn</a>
            <a href="#" class="social-link">GitHub</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Creative Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</body>
</html>`,
     4: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Creative Blog</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; background: #ffffff; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    /* Header */
    .header { background: #ffffff; border-bottom: 1px solid #e5e7eb; position: sticky; top: 0; z-index: 100; backdrop-filter: blur(10px); }
    .header-content { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; }
    .logo { display: flex; align-items: center; gap: 12px; }
    .logo-icon { font-size: 2rem; }
    .logo-text h1 { font-size: 1.5rem; font-weight: 700; color: #1a1a1a; margin-bottom: 2px; }
    .logo-text p { font-size: 0.875rem; color: #6b7280; }
    .nav { display: flex; gap: 32px; }
    .nav-link { text-decoration: none; color: #374151; font-weight: 500; transition: color 0.2s ease; }
    .nav-link:hover { color: #1f2937; }
    .header-actions { display: flex; align-items: center; gap: 16px; }
    .search-btn { background: none; border: none; font-size: 1.25rem; cursor: pointer; padding: 8px; border-radius: 8px; transition: background-color 0.2s ease; }
    .search-btn:hover { background-color: #f3f4f6; }
    .subscribe-btn { background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background-color 0.2s ease; }
    .subscribe-btn:hover { background: #2563eb; }
    
    /* Hero Section */
    .hero { padding: 80px 0; background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); }
    .hero-content { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .hero-badge { display: inline-block; background: #3b82f6; color: white; padding: 6px 12px; border-radius: 20px; font-size: 0.875rem; font-weight: 600; margin-bottom: 20px; }
    .hero-title { font-size: 3rem; font-weight: 700; color: #1f2937; margin-bottom: 20px; line-height: 1.2; }
    .hero-description { font-size: 1.125rem; color: #4b5563; margin-bottom: 30px; line-height: 1.7; }
    .hero-meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 30px; }
    .author { display: flex; align-items: center; gap: 12px; }
    .author-avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
    .author-info { display: flex; flex-direction: column; }
    .author-name { font-weight: 600; color: #1f2937; }
    .post-date { font-size: 0.875rem; color: #6b7280; }
    .read-time { display: flex; align-items: center; gap: 8px; color: #6b7280; font-size: 0.875rem; }
    .read-more-btn { background: #1f2937; color: white; border: none; padding: 14px 28px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background-color 0.2s ease; }
    .read-more-btn:hover { background: #111827; }
    .hero-image { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); }
    .hero-image img { width: 100%; height: 400px; object-fit: cover; }
    .image-overlay { position: absolute; top: 20px; left: 20px; }
    .category-tag { background: rgba(59, 130, 246, 0.9); color: white; padding: 6px 12px; border-radius: 20px; font-size: 0.875rem; font-weight: 600; }
    
    /* Main Content */
    .main-content { padding: 80px 0; }
    .content-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 60px; }
    
    /* Articles Section */
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
    .section-header h2 { font-size: 2rem; font-weight: 700; color: #1f2937; }
    .filter-tabs { display: flex; gap: 8px; }
    .filter-tab { background: none; border: 1px solid #d1d5db; padding: 8px 16px; border-radius: 20px; cursor: pointer; transition: all 0.2s ease; }
    .filter-tab.active, .filter-tab:hover { background: #3b82f6; color: white; border-color: #3b82f6; }
    .articles-grid { display: grid; gap: 40px; }
    .article-card { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .article-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); }
    .article-card.featured { grid-column: 1 / -1; }
    .article-image { position: relative; height: 240px; overflow: hidden; }
    .article-card.featured .article-image { height: 320px; }
    .article-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
    .article-card:hover .article-image img { transform: scale(1.05); }
    .article-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.4); display: flex; flex-direction: column; justify-content: space-between; padding: 20px; opacity: 0; transition: opacity 0.3s ease; }
    .article-card:hover .article-overlay { opacity: 1; }
    .read-more { color: white; font-weight: 600; font-size: 1.125rem; }
    .article-content { padding: 24px; }
    .article-meta { display: flex; gap: 16px; margin-bottom: 12px; }
    .category { background: #eff6ff; color: #1d4ed8; padding: 4px 12px; border-radius: 12px; font-size: 0.875rem; font-weight: 600; }
    .date { color: #6b7280; font-size: 0.875rem; }
    .article-title { font-size: 1.25rem; font-weight: 700; color: #1f2937; margin-bottom: 12px; line-height: 1.4; }
    .article-card.featured .article-title { font-size: 1.5rem; }
    .article-excerpt { color: #4b5563; margin-bottom: 20px; line-height: 1.6; }
    .article-footer { display: flex; justify-content: space-between; align-items: center; }
    .author-mini { display: flex; align-items: center; gap: 8px; }
    .author-mini img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
    .author-mini span { font-size: 0.875rem; color: #6b7280; }
    .article-stats { display: flex; gap: 16px; font-size: 0.875rem; color: #6b7280; }
    
    /* Pagination */
    .pagination { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 60px; }
    .page-btn { background: none; border: 1px solid #d1d5db; padding: 10px 16px; border-radius: 8px; cursor: pointer; transition: all 0.2s ease; }
    .page-btn:hover, .page-btn.active { background: #3b82f6; color: white; border-color: #3b82f6; }
    .page-numbers { display: flex; gap: 8px; }
    .page-dots { padding: 10px 8px; color: #6b7280; }
    
    /* Sidebar */
    .sidebar { display: flex; flex-direction: column; gap: 40px; }
    .sidebar-widget { background: white; border-radius: 16px; padding: 24px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
    .widget-header { margin-bottom: 20px; }
    .widget-header h3 { font-size: 1.25rem; font-weight: 700; color: #1f2937; margin-bottom: 8px; }
    .widget-header p { color: #6b7280; font-size: 0.875rem; }
    
    /* Newsletter Widget */
    .newsletter-form { display: flex; flex-direction: column; gap: 12px; }
    .newsletter-form input { padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 0.875rem; }
    .newsletter-form button { background: #3b82f6; color: white; border: none; padding: 12px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background-color 0.2s ease; }
    .newsletter-form button:hover { background: #2563eb; }
    
    /* Popular Posts */
    .popular-list { display: flex; flex-direction: column; gap: 16px; }
    .popular-item { display: flex; gap: 12px; }
    .popular-item img { width: 60px; height: 60px; border-radius: 8px; object-fit: cover; }
    .popular-content h4 { font-size: 0.875rem; font-weight: 600; color: #1f2937; margin-bottom: 4px; line-height: 1.4; }
    .views { font-size: 0.75rem; color: #6b7280; }
    
    /* Categories */
    .category-list { display: flex; flex-direction: column; gap: 12px; }
    .category-item { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; text-decoration: none; color: inherit; transition: color 0.2s ease; }
    .category-item:hover { color: #3b82f6; }
    .category-count { background: #f3f4f6; color: #6b7280; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
    
    /* Tags */
    .tag-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag { background: #f3f4f6; color: #374151; padding: 6px 12px; border-radius: 16px; font-size: 0.875rem; text-decoration: none; transition: all 0.2s ease; }
    .tag:hover { background: #3b82f6; color: white; }
    
    /* Newsletter CTA */
    .newsletter-cta { background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 80px 0; text-align: center; }
    .cta-content h2 { font-size: 2.5rem; font-weight: 700; margin-bottom: 16px; }
    .cta-content p { font-size: 1.125rem; margin-bottom: 32px; opacity: 0.9; }
    .cta-form { display: flex; gap: 16px; justify-content: center; max-width: 500px; margin: 0 auto; }
    .cta-form input { flex: 1; padding: 16px 20px; border: none; border-radius: 8px; font-size: 1rem; }
    .cta-form button { background: #1f2937; color: white; border: none; padding: 16px 24px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background-color 0.2s ease; }
    .cta-form button:hover { background: #111827; }
    
    /* Footer */
    .footer { background: #1f2937; color: #d1d5db; padding: 60px 0 20px; }
    .footer-content { display: grid; grid-template-columns: 1fr 2fr; gap: 60px; margin-bottom: 40px; }
    .footer-brand .logo { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .footer-brand .logo-icon { font-size: 2rem; }
    .footer-brand h3 { font-size: 1.5rem; font-weight: 700; color: white; }
    .footer-brand p { margin-bottom: 24px; opacity: 0.8; }
    .social-links { display: flex; gap: 16px; }
    .social-link { color: #9ca3af; text-decoration: none; transition: color 0.2s ease; }
    .social-link:hover { color: white; }
    .footer-links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
    .footer-column h4 { color: white; font-weight: 600; margin-bottom: 16px; }
    .footer-column a { display: block; color: #9ca3af; text-decoration: none; margin-bottom: 8px; transition: color 0.2s ease; }
    .footer-column a:hover { color: white; }
    .footer-bottom { display: flex; justify-content: space-between; align-items: center; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1); opacity: 0.6; }
    
    /* Responsive Design */
    @media (max-width: 1024px) {
      .content-grid { grid-template-columns: 1fr; gap: 40px; }
      .hero-content { grid-template-columns: 1fr; text-align: center; }
      .hero-title { font-size: 2.5rem; }
      .section-header { flex-direction: column; gap: 20px; align-items: flex-start; }
      .filter-tabs { width: 100%; overflow-x: auto; }
    }
    @media (max-width: 768px) {
      .header-content { flex-direction: column; gap: 20px; text-align: center; }
      .nav { gap: 20px; }
      .hero { padding: 60px 0; }
      .hero-title { font-size: 2rem; }
      .hero-meta { flex-direction: column; gap: 20px; align-items: flex-start; }
      .cta-form { flex-direction: column; }
      .footer-content { grid-template-columns: 1fr; gap: 40px; }
      .footer-links { grid-template-columns: 1fr; gap: 30px; }
      .footer-bottom { flex-direction: column; gap: 16px; text-align: center; }
    }
    @media (max-width: 480px) {
      .container { padding: 0 16px; }
      .hero-title { font-size: 1.75rem; }
      .article-card.featured .article-image { height: 240px; }
      .article-content { padding: 20px; }
      .article-footer { flex-direction: column; gap: 16px; align-items: flex-start; }
    }
  </style>
</head>
<body>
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
                <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Profile" alt="Author" class="author-avatar" />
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
</body>
</html>`,
  5: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>StyleStore - 온라인 쇼핑몰</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; background: #ffffff; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    /* Header */
    .header { background: #ffffff; border-bottom: 1px solid #e5e7eb; position: sticky; top: 0; z-index: 100; backdrop-filter: blur(10px); }
    .header-top { background: #3b82f6; color: white; text-align: center; padding: 8px 0; font-size: 0.875rem; font-weight: 500; }
    .header-main { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; }
    .logo { display: flex; align-items: center; gap: 12px; }
    .logo-icon { font-size: 2rem; }
    .logo-text h1 { font-size: 1.5rem; font-weight: 700; color: #1a1a1a; margin-bottom: 2px; }
    .logo-text p { font-size: 0.875rem; color: #6b7280; }
    .search-bar { display: flex; flex: 1; max-width: 400px; margin: 0 40px; }
    .search-bar input { flex: 1; padding: 12px 16px; border: 2px solid #e5e7eb; border-radius: 8px 0 0 8px; font-size: 0.875rem; outline: none; transition: border-color 0.2s ease; }
    .search-bar input:focus { border-color: #3b82f6; }
    .search-btn { background: #3b82f6; color: white; border: none; padding: 12px 16px; border-radius: 0 8px 8px 0; cursor: pointer; transition: background-color 0.2s ease; }
    .search-btn:hover { background: #2563eb; }
    .header-actions { display: flex; align-items: center; gap: 16px; }
    .action-btn { display: flex; flex-direction: column; align-items: center; gap: 4px; background: none; border: none; cursor: pointer; padding: 8px; border-radius: 8px; transition: background-color 0.2s ease; }
    .action-btn:hover { background-color: #f3f4f6; }
    .action-btn .icon { font-size: 1.25rem; }
    .action-btn .text { font-size: 0.75rem; color: #6b7280; }
    .action-btn.cart { position: relative; }
    .cart-count { position: absolute; top: 0; right: 0; background: #ef4444; color: white; font-size: 0.75rem; padding: 2px 6px; border-radius: 10px; min-width: 18px; text-align: center; }
    .main-nav { display: flex; gap: 32px; padding: 16px 0; border-top: 1px solid #f3f4f6; }
    .nav-link { text-decoration: none; color: #374151; font-weight: 500; transition: color 0.2s ease; }
    .nav-link:hover { color: #3b82f6; }
    .nav-link.sale { color: #ef4444; font-weight: 600; }
    
    /* Hero Section */
    .hero { padding: 80px 0; background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); }
    .hero-content { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .hero-badge { display: inline-block; background: #ef4444; color: white; padding: 6px 12px; border-radius: 20px; font-size: 0.875rem; font-weight: 600; margin-bottom: 20px; }
    .hero-title { font-size: 3rem; font-weight: 700; color: #1f2937; margin-bottom: 20px; line-height: 1.2; }
    .hero-description { font-size: 1.125rem; color: #4b5563; margin-bottom: 30px; line-height: 1.7; }
    .hero-cta { display: flex; gap: 16px; margin-bottom: 30px; }
    .btn { padding: 14px 28px; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; text-decoration: none; display: inline-block; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-primary:hover { background: #2563eb; transform: translateY(-2px); }
    .btn-outline { background: transparent; color: #3b82f6; border: 2px solid #3b82f6; }
    .btn-outline:hover { background: #3b82f6; color: white; }
    .hero-features { display: flex; gap: 24px; }
    .feature { display: flex; align-items: center; gap: 8px; color: #6b7280; font-size: 0.875rem; }
    .feature-icon { font-size: 1.25rem; }
    .hero-image { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); }
    .hero-image img { width: 100%; height: 400px; object-fit: cover; }
    .hero-overlay { position: absolute; top: 20px; right: 20px; }
    .discount-badge { background: #ef4444; color: white; padding: 8px 16px; border-radius: 20px; font-weight: 600; font-size: 0.875rem; }
    
    /* Categories Section */
    .categories { padding: 80px 0; }
    .section-header { text-align: center; margin-bottom: 60px; }
    .section-header h2 { font-size: 2.5rem; font-weight: 700; color: #1f2937; margin-bottom: 16px; }
    .section-header p { font-size: 1.125rem; color: #6b7280; }
    .categories-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; }
    .category-card { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
    .category-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); }
    .category-image { height: 200px; overflow: hidden; }
    .category-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
    .category-card:hover .category-image img { transform: scale(1.05); }
    .category-content { padding: 24px; text-align: center; }
    .category-content h3 { font-size: 1.25rem; font-weight: 600; color: #1f2937; margin-bottom: 8px; }
    .category-content p { color: #6b7280; margin-bottom: 12px; }
    .product-count { background: #eff6ff; color: #1d4ed8; padding: 4px 12px; border-radius: 12px; font-size: 0.875rem; font-weight: 600; }
    
    /* Featured Products */
    .featured-products { padding: 80px 0; background: #f9fafb; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin-bottom: 40px; }
    .product-card { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .product-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1); }
    .product-image { position: relative; height: 280px; overflow: hidden; }
    .product-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
    .product-card:hover .product-image img { transform: scale(1.05); }
    .product-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.7); display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 12px; opacity: 0; transition: opacity 0.3s ease; }
    .product-card:hover .product-overlay { opacity: 1; }
    .quick-view, .add-to-cart { background: white; color: #1f2937; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; }
    .quick-view:hover, .add-to-cart:hover { background: #3b82f6; color: white; }
    .product-badges { position: absolute; top: 16px; left: 16px; display: flex; flex-direction: column; gap: 8px; }
    .badge { padding: 4px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; color: white; }
    .badge.new { background: #10b981; }
    .badge.sale { background: #ef4444; }
    .badge.hot { background: #f59e0b; }
    .badge.best { background: #8b5cf6; }
    .product-content { padding: 20px; }
    .product-category { color: #6b7280; font-size: 0.875rem; margin-bottom: 8px; }
    .product-title { font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 8px; }
    .product-rating { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .stars { color: #f59e0b; }
    .review-count { color: #6b7280; font-size: 0.875rem; }
    .product-price { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .current-price { font-size: 1.25rem; font-weight: 700; color: #1f2937; }
    .original-price { color: #9ca3af; text-decoration: line-through; font-size: 1rem; }
    .product-actions { display: flex; gap: 12px; }
    .wishlist-btn, .compare-btn { background: #f3f4f6; border: none; padding: 8px; border-radius: 8px; cursor: pointer; transition: background-color 0.2s ease; }
    .wishlist-btn:hover, .compare-btn:hover { background: #e5e7eb; }
    .view-more { text-align: center; }
    
    /* Newsletter Section */
    .newsletter { padding: 80px 0; background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; }
    .newsletter-content { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .newsletter-text h2 { font-size: 2.5rem; font-weight: 700; margin-bottom: 16px; }
    .newsletter-text p { font-size: 1.125rem; margin-bottom: 24px; opacity: 0.9; }
    .newsletter-benefits { display: flex; flex-direction: column; gap: 8px; }
    .newsletter-benefits span { font-size: 0.875rem; opacity: 0.9; }
    .newsletter-form { display: flex; flex-direction: column; gap: 16px; }
    .form-group { display: flex; gap: 12px; }
    .form-group input { flex: 1; padding: 16px 20px; border: none; border-radius: 8px; font-size: 1rem; }
    .form-group button { background: #1f2937; color: white; border: none; padding: 16px 24px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background-color 0.2s ease; }
    .form-group button:hover { background: #111827; }
    .form-checkbox { display: flex; align-items: center; gap: 8px; font-size: 0.875rem; opacity: 0.9; }
    
    /* Footer */
    .footer { background: #1f2937; color: #d1d5db; padding: 60px 0 20px; }
    .footer-content { display: grid; grid-template-columns: 1fr 2fr; gap: 60px; margin-bottom: 40px; }
    .footer-brand .logo { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .footer-brand .logo-icon { font-size: 2rem; }
    .footer-brand h3 { font-size: 1.5rem; font-weight: 700; color: white; }
    .footer-brand p { margin-bottom: 24px; opacity: 0.8; }
    .social-links { display: flex; gap: 16px; }
    .social-link { color: #9ca3af; text-decoration: none; transition: color 0.2s ease; }
    .social-link:hover { color: white; }
    .footer-links { display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; }
    .footer-column h4 { color: white; font-weight: 600; margin-bottom: 16px; }
    .footer-column a { display: block; color: #9ca3af; text-decoration: none; margin-bottom: 8px; transition: color 0.2s ease; }
    .footer-column a:hover { color: white; }
    .contact-info p { margin-bottom: 8px; font-size: 0.875rem; }
    .footer-bottom { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-top: 1px solid #374151; font-size: 0.875rem; }
    .footer-legal { display: flex; gap: 24px; }
    .footer-legal a { color: #9ca3af; text-decoration: none; transition: color 0.2s ease; }
    .footer-legal a:hover { color: white; }
    .payment-methods { display: flex; align-items: center; gap: 12px; }
    .footer-copyright { text-align: center; padding-top: 20px; border-top: 1px solid #374151; font-size: 0.875rem; opacity: 0.6; }
    .footer-copyright p { margin-bottom: 8px; }
    
    /* Responsive Design */
    @media (max-width: 1024px) {
      .hero-content { grid-template-columns: 1fr; text-align: center; }
      .hero-title { font-size: 2.5rem; }
      .newsletter-content { grid-template-columns: 1fr; text-align: center; }
      .footer-content { grid-template-columns: 1fr; gap: 40px; }
      .footer-links { grid-template-columns: repeat(2, 1fr); gap: 30px; }
    }
    @media (max-width: 768px) {
      .header-main { flex-direction: column; gap: 20px; }
      .search-bar { margin: 0; max-width: 100%; }
      .main-nav { gap: 20px; overflow-x: auto; padding: 16px 0; }
      .hero { padding: 60px 0; }
      .hero-title { font-size: 2rem; }
      .hero-features { flex-direction: column; gap: 16px; }
      .categories-grid { grid-template-columns: 1fr; }
      .products-grid { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; gap: 16px; text-align: center; }
      .payment-methods { flex-direction: column; gap: 8px; }
    }
    @media (max-width: 480px) {
      .container { padding: 0 16px; }
      .hero-title { font-size: 1.75rem; }
      .section-header h2 { font-size: 2rem; }
      .form-group { flex-direction: column; }
      .form-group button { width: 100%; }
    }
  </style>
</head>
<body>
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
            <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Spring+Collection" alt="Spring Collection" />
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
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Women's+Fashion" alt="Women's Fashion" />
            </div>
            <div class="category-content">
              <h3>여성의류</h3>
              <p>트렌디한 여성 패션</p>
              <span class="product-count">150+ 상품</span>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="https://via.placeholder.com/400x300/F5A623/FFFFFF?text=Men's+Fashion" alt="Men's Fashion" />
            </div>
            <div class="category-content">
              <h3>남성의류</h3>
              <p>세련된 남성 패션</p>
              <span class="product-count">120+ 상품</span>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Shoes" alt="Shoes" />
            </div>
            <div class="category-content">
              <h3>신발</h3>
              <p>편안하고 스타일리시한</p>
              <span class="product-count">80+ 상품</span>
            </div>
          </div>
          <div class="category-card">
            <div class="category-image">
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Accessories" alt="Accessories" />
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
              <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Product+1" alt="Product 1" />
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
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Product+2" alt="Product 2" />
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
              <img src="https://via.placeholder.com/400x300/F5A623/FFFFFF?text=Product+3" alt="Product 3" />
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
              <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Product+4" alt="Product 4" />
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
              <img src="https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Product+5" alt="Product 5" />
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
              <img src="https://via.placeholder.com/400x300/F5A623/FFFFFF?text=Product+6" alt="Product 6" />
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
</body>
</html>`,
  3: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>기업 사이트 A</title>
  <style>
    :root {
      --primary: #2563eb;
      --primary-600: #1d4ed8;
      --text-strong: #0f172a;
      --text: #334155;
      --muted: #64748b;
      --bg: #ffffff;
      --surface: #ffffff;
      --ring: rgba(37, 99, 235, 0.18);
      --border: rgba(2, 6, 23, 0.08);
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans KR', Arial, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; color: var(--text); background: #fff; }
    a { color: inherit; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:12px 18px; border-radius:10px; font-weight:700; cursor:pointer; text-decoration:none; border:1px solid transparent; transition: .2s ease; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-600); }
    .btn-outline { background: transparent; color: var(--primary); border-color: var(--primary); }
    .section { padding: 72px 0; }
    .section-header { text-align:center; margin-bottom: 28px; }
    .section-header h2 { margin: 0 0 10px; font-size: 30px; font-weight: 800; color: var(--text-strong); }
    .section-header p { margin: 0; color: #475569; }

    /* Header */
    .site-header { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.85); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border); }
    .header-inner { display:flex; align-items:center; justify-content:space-between; height: 64px; }
    .logo { display:flex; align-items:center; gap: 8px; font-weight: 800; color: var(--text-strong); }
    .logo-mark { width: 32px; height: 32px; border-radius: 8px; background: var(--primary); display:grid; place-items:center; color:#fff; font-weight:800; }
    .nav { display:flex; align-items:center; gap: 18px; }
    .nav a { text-decoration:none; color:#0f172a; font-weight:600; }
    .nav a:hover { color: var(--primary); }
    .nav-cta { display:flex; align-items:center; gap: 12px; }

    /* Hero */
    .hero { background: linear-gradient(180deg, #ffffff 0%, rgba(240,245,255,0.7) 35%, #ffffff 100%); padding: 80px 0 64px; }
    .hero-grid { display:grid; grid-template-columns: 1.1fr 0.9fr; gap: 40px; align-items: center; }
    .eyebrow { display:inline-block; font-weight:600; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color: var(--primary); background: rgba(37,99,235,.08); border:1px solid var(--ring); padding:6px 10px; border-radius:999px; margin-bottom:14px; }
    .headline { font-size: 42px; line-height: 1.15; font-weight: 800; margin: 0 0 12px; color: var(--text-strong); }
    .subhead { font-size: 18px; line-height: 1.6; color: var(--text); margin: 0 0 22px; }
    .hero-quick { display:flex; gap: 16px; margin-top: 18px; color: #475569; }
    .visual { border-radius:20px; overflow:hidden; box-shadow: 0 10px 30px rgba(0,0,0,.08); background:#e2e8f0; }
    .visual img { width: 100%; height: 360px; object-fit: cover; display:block; }

    /* About */
    .about-grid { display:grid; grid-template-columns: 1fr 1fr; gap: 28px; }
    .about-card { background:#fff; border:1px solid var(--border); border-radius: 16px; padding: 20px; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
    .about-card h3 { margin: 0 0 6px; font-size: 18px; font-weight: 800; color: var(--text-strong); }
    .timeline { list-style: none; padding: 0; margin: 10px 0 0; border-left: 2px solid rgba(15,23,42,.08); }
    .timeline li { padding: 10px 0 10px 12px; position: relative; }
    .timeline li::before { content: ''; position: absolute; left: -6px; top: 16px; width: 10px; height: 10px; background: var(--primary); border-radius: 50%; }

    /* Services */
    .grid-3 { display:grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .service-card { background:#fff; border:1px solid var(--border); border-radius: 16px; padding: 20px; box-shadow: 0 6px 18px rgba(0,0,0,.06); transition: .2s; }
    .service-card:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(0,0,0,.08); }
    .service-icon { width:48px; height:48px; border-radius: 12px; display:grid; place-items:center; background: rgba(37,99,235,.08); border:1px solid var(--ring); color: var(--primary); font-weight: 800; margin-bottom: 10px; }
    .service-card h3 { margin: 0 0 6px; color: var(--text-strong); }
    .service-card p { margin: 0; color: #475569; }

    /* Portfolio */
    .portfolio-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .portfolio-card { border-radius: 16px; overflow:hidden; background:#fff; border:1px solid var(--border); box-shadow: 0 6px 18px rgba(0,0,0,.06); }
    .portfolio-card img { width: 100%; height: 180px; object-fit: cover; display:block; }
    .portfolio-card .cap { padding: 12px 14px; font-weight: 600; color: var(--text-strong); }

    /* Testimonials */
    .testimonials-grid { display:grid; grid-template-columns: repeat(3,1fr); gap: 18px; }
    .t-card { border:1px solid var(--border); border-radius: 16px; padding: 18px; background:#fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
    .t-quote { margin: 8px 0 12px; color:#1f2937; }
    .t-person { display:flex; align-items:center; gap: 10px; }
    .t-avatar { width: 36px; height: 36px; border-radius: 999px; background: var(--primary); color:#fff; display:grid; place-items:center; font-weight:800; }
    .t-name { font-weight: 800; color: var(--text-strong); }
    .t-role { color:#6b7280; font-size: 13px; }

    /* News */
    .news-grid { display:grid; grid-template-columns: 2fr 1fr; gap: 20px; }
    .news-list { border:1px solid var(--border); border-radius: 16px; overflow:hidden; background:#fff; }
    .news-item { display:flex; gap: 12px; padding: 14px; border-bottom:1px solid var(--border); align-items:center; }
    .news-item:last-child { border-bottom: 0; }
    .news-date { font-weight:700; color: var(--primary); min-width: 86px; }
    .news-title { font-weight: 700; color: var(--text-strong); }
    .notice { border:1px solid var(--border); border-radius: 16px; padding: 16px; background: #f8fafc; }

    /* Contact */
    .contact-grid { display:grid; grid-template-columns: 1.2fr 0.8fr; gap: 24px; }
    .form-card, .map-card { border:1px solid var(--border); border-radius: 16px; padding: 16px; background:#fff; box-shadow: 0 6px 18px rgba(0,0,0,.06); }
    .form-row { display:grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .input { width:100%; padding: 12px 12px; border:1px solid var(--border); border-radius: 10px; outline: none; font-size: 14px; }
    .input:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(37,99,235,.12); }
    textarea.input { min-height: 120px; resize: vertical; }
    .form-actions { display:flex; justify-content:flex-end; margin-top: 12px; }
    .map { width: 100%; height: 300px; background: #e2e8f0; border-radius: 12px; display:grid; place-items:center; color:#475569; }

    /* Footer */
    .footer { background:#0b1220; color:#cbd5e1; padding: 32px 0 14px; margin-top: 40px; }
    .footer-grid { display:grid; grid-template-columns: 1.2fr 1fr auto; gap:20px; align-items:center; }
    .company { display:flex; flex-direction:column; gap: 6px; }
    .social { display:flex; gap: 12px; }
    .social a { color:#9ca3af; text-decoration:none; font-weight:700; }
    .social a:hover { color:#e5e7eb; }
    .copyright { text-align:center; font-size:12px; color:#94a3b8; padding-top:10px; }

    @media (max-width: 1024px) {
      .hero-grid { grid-template-columns: 1fr; }
      .about-grid { grid-template-columns: 1fr; }
      .grid-3 { grid-template-columns: 1fr 1fr; }
      .portfolio-grid { grid-template-columns: 1fr 1fr; }
      .testimonials-grid { grid-template-columns: 1fr 1fr; }
      .news-grid { grid-template-columns: 1fr; }
      .contact-grid { grid-template-columns: 1fr; }
      .footer-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) {
      .grid-3, .portfolio-grid, .testimonials-grid { grid-template-columns: 1fr; }
      .headline { font-size: 34px; }
    }
  </style>
</head>
<body>
  <!-- Header -->
  <header class="site-header">
    <div class="container header-inner">
      <div class="logo"><div class="logo-mark">A</div>기업 사이트 A</div>
      <nav class="nav">
        <a href="#about">회사소개</a>
        <a href="#services">서비스</a>
        <a href="#portfolio">포트폴리오</a>
        <a href="#testimonials">후기</a>
        <a href="#news">뉴스</a>
        <a href="#contact">문의</a>
      </nav>
      <div class="nav-cta">
        <a class="btn btn-primary" href="#contact">문의하기</a>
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
        <div>
          <a class="btn btn-primary" href="#contact">상담 요청</a>
          <a class="btn btn-outline" href="#services" style="margin-left:8px">서비스 소개</a>
        </div>
        <div class="hero-quick">
          <span>✔ 10+년 업력</span>
          <span>✔ 300+ 프로젝트</span>
          <span>✔ 만족도 4.9/5.0</span>
        </div>
      </div>
      <div class="visual">
        <img src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Company+Visual"/>
      </div>
    </div>
  </section>

  <!-- About Us -->
  <section id="about" class="section">
    <div class="container">
      <div class="section-header">
        <h2>About Us</h2>
        <p>연혁, 비전과 미션</p>
      </div>
      <div class="about-grid">
        <div class="about-card">
          <h3>연혁</h3>
          <ul class="timeline">
            <li><strong>2024</strong> 글로벌 파트너십 체결 및 신규 서비스 출시</li>
            <li><strong>2021</strong> 200번째 프로젝트 달성</li>
            <li><strong>2018</strong> AI 기반 분석 서비스 도입</li>
            <li><strong>2014</strong> 법인 설립</li>
          </ul>
        </div>
        <div class="about-card">
          <h3>비전 & 미션</h3>
          <p><strong>비전:</strong> 신뢰 기반의 혁신으로 고객의 지속 성장을 돕는 최고의 파트너</p>
          <p><strong>미션:</strong> 데이터와 기술을 바탕으로 측정 가능한 비즈니스 성과를 창출</p>
          <p><strong>가치:</strong> 고객 중심, 성과 지향, 지속 가능성</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section id="services" class="section" style="background:#f8fafc">
    <div class="container">
      <div class="section-header">
        <h2>Our Services</h2>
        <p>핵심 역량에 집중한 전문 서비스</p>
      </div>
      <div class="grid-3">
        <div class="service-card">
          <div class="service-icon">💡</div>
          <h3>전략 컨설팅</h3>
          <p>시장 분석과 데이터 인사이트를 통한 성장 전략 수립</p>
        </div>
        <div class="service-card">
          <div class="service-icon">🧩</div>
          <h3>디지털 전환</h3>
          <p>업무 효율화를 위한 시스템 구축 및 자동화</p>
        </div>
        <div class="service-card">
          <div class="service-icon">🚀</div>
          <h3>마케팅 퍼포먼스</h3>
          <p>성과 지향 광고/캠페인 운영 및 최적화</p>
        </div>
        <div class="service-card">
          <div class="service-icon">🔒</div>
          <h3>보안/컴플라이언스</h3>
          <p>엔터프라이즈급 보안 정책 수립과 점검</p>
        </div>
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
        <div class="portfolio-card">
          <img src="https://via.placeholder.com/300x200/50E3C2/FFFFFF?text=Case+A" alt="Case A" />
          <div class="cap">제조 A사 디지털 전환 (생산성 35%↑)</div>
        </div>
        <div class="portfolio-card">
          <img src="https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Case+B" alt="Case B" />
          <div class="cap">핀테크 B사 보안 고도화 (사고 0건 유지)</div>
        </div>
        <div class="portfolio-card">
          <img src="https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Case+C" alt="Case C" />
          <div class="cap">리테일 C사 마케팅 ROAS 2.1배</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="testimonials" class="section" style="background:#f8fafc">
    <div class="container">
      <div class="section-header">
        <h2>고객 후기</h2>
        <p>파트너들의 생생한 피드백</p>
      </div>
      <div class="testimonials-grid">
        <div class="t-card">
          <p class="t-quote">"프로젝트 운영이 체계적이고, 결과물이 명확합니다."</p>
          <div class="t-person"><div class="t-avatar">HJ</div><div><div class="t-name">홍지수</div><div class="t-role">전략기획, D사</div></div></div>
        </div>
        <div class="t-card">
          <p class="t-quote">"도입 이후 팀 생산성이 눈에 띄게 향상되었습니다."</p>
          <div class="t-person"><div class="t-avatar">MS</div><div><div class="t-name">문성훈</div><div class="t-role">운영총괄, E사</div></div></div>
        </div>
        <div class="t-card">
          <p class="t-quote">"보안 점검과 가이드 덕분에 리스크를 크게 낮췄어요."</p>
          <div class="t-person"><div class="t-avatar">SY</div><div><div class="t-name">신예린</div><div class="t-role">보안담당, F사</div></div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- News / Notices -->
  <section id="news" class="section">
    <div class="container">
      <div class="section-header">
        <h2>뉴스 & 공지</h2>
        <p>최신 소식과 안내사항</p>
      </div>
      <div class="news-grid">
        <div class="news-list">
          <div class="news-item"><div class="news-date">2025-08-10</div><div class="news-title">신규 파트너십 체결 안내</div></div>
          <div class="news-item"><div class="news-date">2025-07-22</div><div class="news-title">AI 분석 서비스 베타 오픈</div></div>
          <div class="news-item"><div class="news-date">2025-06-30</div><div class="news-title">보안 컨설팅 세미나 개최</div></div>
          <div class="news-item"><div class="news-date">2025-06-02</div><div class="news-title">ISO 인증 갱신 완료</div></div>
        </div>
        <div class="notice">
          <strong>공지:</strong> 고객센터 운영시간이 변경되었습니다. (평일 09:00 ~ 18:00)
        </div>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact" class="section" style="background:#f8fafc">
    <div class="container">
      <div class="section-header">
        <h2>문의하기</h2>
        <p>프로젝트 상담을 요청해 주세요</p>
      </div>
      <div class="contact-grid">
        <div class="form-card">
          <form onsubmit="event.preventDefault(); alert('문의가 접수되었습니다. 빠르게 연락드리겠습니다.'); this.reset();">
            <div class="form-row">
              <input class="input" type="text" placeholder="이름" required />
              <input class="input" type="email" placeholder="이메일" required />
            </div>
            <div class="form-row" style="margin-top:12px">
              <input class="input" type="text" placeholder="회사명" />
              <input class="input" type="text" placeholder="연락처" />
            </div>
            <div style="margin-top:12px">
              <textarea class="input" placeholder="문의 내용" required></textarea>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">문의 보내기</button>
            </div>
          </form>
        </div>
        <div class="map-card">
          <div class="map">지도 위치(예: 서울 강남) 표시 영역</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container footer-grid">
      <div class="company">
        <div class="logo"><div class="logo-mark">A</div>기업 사이트 A</div>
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
    <div class="container copyright">© ${new Date().getFullYear()} Company A. All rights reserved.</div>
  </footer>
</body>
</html>`,
  6: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>고전환 랜딩 페이지</title>
  <style>
    :root {
      --primary: #2563eb;
      --text-strong: #0f172a;
      --text: #334155;
      --muted: #64748b;
      --bg: #ffffff;
      --surface: #ffffff;
      --ring: rgba(37, 99, 235, 0.18);
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans KR', Arial, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; color: var(--text); background: linear-gradient(180deg, #ffffff 0%, rgba(240,245,255,0.7) 35%, #ffffff 100%); }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }

    /* Hero */
    .hero { padding: 72px 0 56px; }
    .hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 40px; align-items: center; }
    .eyebrow { display:inline-block; font-weight:600; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color: var(--primary); background: rgba(37,99,235,.08); border:1px solid var(--ring); padding:6px 10px; border-radius:999px; margin-bottom:14px; }
    .headline { font-size: 44px; line-height: 1.15; font-weight: 800; margin: 0 0 12px; color: var(--text-strong); }
    .subhead { font-size: 18px; line-height: 1.6; color: var(--text); margin: 0 0 22px; }
    .cta-group { display:flex; gap:12px; align-items:center; margin-bottom:16px; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:12px 18px; border-radius:10px; font-weight:700; cursor:pointer; text-decoration:none; border:1px solid transparent; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-outline { background: transparent; color: var(--primary); border-color: var(--primary); }
    .social-proof { display:flex; align-items:center; gap:12px; color:#475569; }
    .visual { border-radius:20px; overflow:hidden; box-shadow: 0 10px 30px rgba(0,0,0,.08); }
    .visual img { width: 100%; height: 340px; object-fit: cover; display:block; }

    /* Sections */
    .section { padding: 64px 0; }
    .section-header { text-align:center; margin-bottom:28px; }
    .section-header h2 { margin:0 0 10px; font-size:28px; font-weight:800; color: var(--text-strong); }
    .section-header p { margin:0; color:#475569; }

    /* Features */
    .grid-3 { display:grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .card { background: rgba(255,255,255,.9); border:1px solid rgba(0,0,0,.04); border-radius:14px; padding:18px; box-shadow: 0 6px 20px rgba(0,0,0,.06); }
    .feature-icon { width:48px; height:48px; display:grid; place-items:center; background: rgba(37,99,235,.08); border:1px solid var(--ring); border-radius:12px; margin-bottom:12px; color: var(--primary); font-weight: 800; }
    .card h3 { margin:0 0 6px; font-weight:700; color:#111827; }
    .card p { margin:0; color:#475569; }

    /* Testimonials */
    .quote { margin:10px 0 16px; color:#1f2937; }
    .person { display:flex; align-items:center; gap:10px; margin-top: 8px; }
    .avatar { width:32px; height:32px; border-radius:50%; display:grid; place-items:center; background: var(--primary); color:#fff; font-size:12px; font-weight:700; }
    .name { font-weight:700; color:#111827; }
    .role { color:#6b7280; font-size:13px; }
    .stars { margin-top: 6px; color: #f59e0b; }

    /* Pricing */
    .pricing .price-card { position: relative; }
    .badge { position:absolute; top:16px; right:16px; font-size:11px; color: var(--primary); background: rgba(37,99,235,.08); border:1px solid var(--ring); border-radius:999px; padding:4px 8px; }
    .price { margin:8px 0 12px; }
    .amount { font-size:28px; font-weight:800; color:var(--text-strong); margin-right:4px; }
    .period { color:#6b7280; }
    .features-list { list-style:none; padding:0; margin:0 0 14px; display:grid; gap:8px; color:#374151; }
    .btn-full { width:100%; }

    /* FAQ */
    details { border:1px solid rgba(0,0,0,.06); border-radius:12px; padding:12px 14px; background:#fff; }
    details + details { margin-top:12px; }
    summary { cursor:pointer; font-weight:600; color:#111827; }
    details p { margin:8px 0 0; color:#334155; }

    /* Footer */
    .footer { background:#0b1220; color:#cbd5e1; padding:32px 0 14px; }
    .footer-grid { display:grid; grid-template-columns: 1.2fr 1fr auto; gap:20px; align-items:center; }
    .brand { display:flex; flex-direction:column; gap:8px; }
    .logo { display:flex; align-items:center; gap:8px; color:#e2e8f0; font-weight:800; }
    .links { display:flex; gap:16px; }
    .links a { color:#9ca3af; text-decoration:none; }
    .links a:hover { color:#e5e7eb; }
    .copyright { text-align:center; font-size:12px; color:#94a3b8; padding-top:10px; }

    @media (max-width: 1024px) {
      .hero-grid { grid-template-columns: 1fr; }
      .grid-3 { grid-template-columns: 1fr 1fr; }
      .footer-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) {
      .headline { font-size: 34px; }
      .grid-3 { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <!-- Hero -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <div class="eyebrow">신뢰할 수 있는 비즈니스 성장 파트너</div>
        <h1 class="headline">전환을 만드는 랜딩 페이지로<br/>지금 바로 성장하세요</h1>
        <p class="subhead">명확한 가치 제안, 강력한 사회적 증거, 설득력 있는 CTA로 방문자를 고객으로 전환합니다.</p>
        <div class="cta-group">
          <a class="btn btn-primary" href="#pricing">지금 시작하기</a>
          <a class="btn btn-outline" href="#features">데모 보기</a>
        </div>
        <div class="social-proof">
          <span>✅ 5,000+ 팀이 신뢰합니다</span>
          <span>⭐ 평점 4.9 / 5.0</span>
        </div>
      </div>
      <div class="visual">
        <img src="https://via.placeholder.com/400x300/F5A623/FFFFFF?text=제품 미리보기"/>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section id="features" class="section features">
    <div class="container">
      <div class="section-header">
        <h2>전환을 높이는 핵심 요소</h2>
        <p>방문자가 가치와 신뢰를 빠르게 이해하도록 설계된 구성</p>
      </div>
      <div class="grid-3">
        <div class="card">
          <div class="feature-icon">⚡</div>
          <h3>초고속 제작</h3>
          <p>직관적인 빌더와 템플릿으로 몇 분 만에 완성</p>
        </div>
        <div class="card">
          <div class="feature-icon">🛡️</div>
          <h3>신뢰 중심 설계</h3>
          <p>사회적 증거와 보증 배지로 신뢰 형성</p>
        </div>
        <div class="card">
          <div class="feature-icon">📈</div>
          <h3>분석과 최적화</h3>
          <p>실시간 분석으로 CTA와 카피를 지속적으로 개선</p>
        </div>
        <div class="card">
          <div class="feature-icon">📱</div>
          <h3>완벽한 반응형</h3>
          <p>모든 디바이스에서 최적의 경험 제공</p>
        </div>
        <div class="card">
          <div class="feature-icon">✨</div>
          <h3>AI 카피 제안</h3>
          <p>더 높은 전환을 위한 카피 추천</p>
        </div>
        <div class="card">
          <div class="feature-icon">🎨</div>
          <h3>브랜드 일관성</h3>
          <p>색상/타이포를 손쉽게 브랜드에 맞춤</p>
        </div>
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
        <div class="card">
          <p class="quote">"이틀 만에 전환율이 2.3배 올랐어요."</p>
          <div class="person"><div class="avatar">MJ</div><div><div class="name">김민지</div><div class="role">마케팅 매니저, A사</div></div></div>
          <div class="stars">★★★★★</div>
        </div>
        <div class="card">
          <p class="quote">"세팅이 간단하고, 디자인이 정말 깔끔합니다."</p>
          <div class="person"><div class="avatar">JH</div><div><div class="name">박지훈</div><div class="role">대표, 스타트업 B</div></div></div>
          <div class="stars">★★★★★</div>
        </div>
        <div class="card">
          <p class="quote">"팀이 바로 실행할 수 있는 체계적인 구성."</p>
          <div class="person"><div class="avatar">SY</div><div><div class="name">이서윤</div><div class="role">프로덕트 리드, C사</div></div></div>
          <div class="stars">★★★★☆</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section id="pricing" class="section pricing">
    <div class="container">
      <div class="section-header">
        <h2>간단하고 투명한 가격</h2>
        <p>팀의 규모와 단계에 맞게 선택하세요</p>
      </div>
      <div class="grid-3">
        <div class="card price-card">
          <div class="badge" style="display:none">가장 인기</div>
          <div class="amount">₩0</div><span class="period">/월</span>
          <ul class="features-list">
            <li>기본 블록</li>
            <li>기초 분석</li>
            <li>커뮤니티 지원</li>
          </ul>
          <a class="btn btn-full btn-outline" href="#">시작하기</a>
        </div>
        <div class="card price-card">
          <div class="badge">가장 인기</div>
          <div class="amount">₩19,000</div><span class="period">/월</span>
          <ul class="features-list">
            <li>모든 블록</li>
            <li>고급 분석</li>
            <li>A/B 테스트</li>
            <li>우선 지원</li>
          </ul>
          <a class="btn btn-full btn-primary" href="#">시작하기</a>
        </div>
        <div class="card price-card">
          <div class="badge" style="display:none">가장 인기</div>
          <div class="amount">₩49,000</div><span class="period">/월</span>
          <ul class="features-list">
            <li>팀 협업</li>
            <li>확장 권한</li>
            <li>맞춤 가이드</li>
            <li>전담 지원</li>
          </ul>
          <a class="btn btn-full btn-outline" href="#">시작하기</a>
        </div>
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
      <details>
        <summary>정말 몇 분만에 만들 수 있나요?</summary>
        <p>프리셋과 블록을 조합하면 평균 10분 내에 초안이 완성됩니다.</p>
      </details>
      <details>
        <summary>무료 요금제로도 충분할까요?</summary>
        <p>간단한 캠페인이라면 Starter로 충분합니다. 최적화 기능은 Pro부터 제공됩니다.</p>
      </details>
      <details>
        <summary>내 도메인을 연결할 수 있나요?</summary>
        <p>예. DNS 설정을 통해 커스텀 도메인을 연결할 수 있습니다.</p>
      </details>
      <details>
        <summary>팀 협업은 어떻게 하나요?</summary>
        <p>Business 요금제에서 권한과 승인 흐름을 제공합니다.</p>
      </details>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container footer-grid">
      <div class="brand">
        <div class="logo">⚡ <span>SiteAI</span></div>
        <p>아이디어를 전환으로. 몇 분만에 프로급 랜딩 페이지를 만들어요.</p>
      </div>
      <div class="links">
        <a href="#">개인정보처리방침</a>
        <a href="#">이용약관</a>
        <a href="#">문의하기</a>
      </div>
      <div>
        <a class="btn btn-primary" href="#">무료로 시작하기</a>
      </div>
    </div>
    <div class="container copyright">© ${new Date().getFullYear()} SiteAI. All rights reserved.</div>
  </footer>
</body>
</html>`
}


