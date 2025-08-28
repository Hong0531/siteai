<template>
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
              <img src="http://v1api.gosky.kr/file/files/test_backimage2_ea4cfa7d-b40d-4473-be70-db0b750da3cf.jpg" alt="Profile" />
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
              <img src="http://v1api.gosky.kr/file/files/test_backimage1_1c232094-aed4-4e49-b5c8-b6078e718eb6.jpg" alt="Project 1" />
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
              <img src="http://v1api.gosky.kr/file/files/test_backimage3_2fc5c4ea-f4bc-41c1-8132-6186275f79fd.jpg" alt="Project 2" />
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
              <img src="http://v1api.gosky.kr/file/files/test_backimage2_ea4cfa7d-b40d-4473-be70-db0b750da3cf.jpg" alt="Project 3" />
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
</template>

<script>
export default {
  name: 'CreativePortfolio'
}
</script>

<style scoped>
/* Reset and Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.creative-portfolio {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #1a1a1a;
  background: #ffffff;
  overflow-x: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Hero Section */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.floating-shapes {
  position: absolute;
  width: 100%;
  height: 100%;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 60px;
  height: 60px;
  bottom: 20%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 100px;
  height: 100px;
  top: 30%;
  right: 30%;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

.hero-content {
  position: relative;
  z-index: 2;
  width: 100%;
}

.hero-content .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 20px;
  line-height: 1.1;
}

.title-line {
  display: block;
  transform: translateX(-100px);
  opacity: 0;
  animation: slideInLeft 1s ease-out forwards;
}

.title-line:nth-child(2) {
  animation-delay: 0.3s;
}

@keyframes slideInLeft {
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.hero-subtitle {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 40px;
  animation: fadeInUp 1s ease-out 0.6s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-cta {
  display: flex;
  gap: 20px;
  animation: fadeInUp 1s ease-out 0.9s both;
}

.btn {
  padding: 15px 30px;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: #ffffff;
  color: #667eea;
}

.btn-primary:hover {
  background: #f8f9fa;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-outline {
  background: transparent;
  color: #ffffff;
  border: 2px solid #ffffff;
}

.btn-outline:hover {
  background: #ffffff;
  color: #667eea;
  transform: translateY(-2px);
}

/* Hero Visual */
.hero-visual {
  position: relative;
}

.visual-container {
  position: relative;
  height: 400px;
}

.floating-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  animation: floatCard 4s ease-in-out infinite;
}

.card-1 {
  top: 0;
  left: 0;
  animation-delay: 0s;
}

.card-2 {
  top: 50%;
  right: 0;
  animation-delay: 1s;
}

.card-3 {
  bottom: 0;
  left: 20%;
  animation-delay: 2s;
}

@keyframes floatCard {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
}

.card-content {
  text-align: center;
}

.card-icon {
  font-size: 2rem;
  margin-bottom: 10px;
}

.card-content h3 {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1a1a1a;
}

/* About Section */
.about {
  padding: 120px 0;
  background: #f8f9fa;
}

.section-header {
  text-align: center;
  margin-bottom: 80px;
}

.section-title {
  font-size: 3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 20px;
}

.section-subtitle {
  font-size: 1.25rem;
  color: #666;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.about-description {
  font-size: 1.1rem;
  color: #444;
  margin-bottom: 40px;
  line-height: 1.8;
}

.skills-grid {
  display: grid;
  gap: 30px;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: #ffffff;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.skill-item:hover {
  transform: translateY(-5px);
}

.skill-icon {
  font-size: 2rem;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.skill-item h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 5px;
}

.skill-item p {
  color: #666;
  font-size: 0.9rem;
}

/* About Visual */
.about-visual {
  position: relative;
}

.profile-image {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.profile-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: white;
  padding: 40px 20px 20px;
  text-align: center;
}

.overlay-content h3 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.overlay-content p {
  font-size: 0.9rem;
  opacity: 0.9;
}

/* Projects Section */
.projects {
  padding: 120px 0;
  background: #ffffff;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
}

.project-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.project-card:hover {
  transform: translateY(-10px);
}

.project-image {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.1);
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(102, 126, 234, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.overlay-content {
  text-align: center;
  color: white;
  padding: 20px;
}

.overlay-content h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.overlay-content p {
  margin-bottom: 20px;
  opacity: 0.9;
}

.project-tags {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.project-tags span {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

/* Contact Section */
.contact {
  padding: 120px 0;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: start;
}

.contact-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.contact-description {
  font-size: 1.1rem;
  margin-bottom: 40px;
  opacity: 0.9;
}

.contact-details {
  display: grid;
  gap: 30px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 20px;
}

.contact-icon {
  font-size: 1.5rem;
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.contact-item h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 5px;
}

.contact-item p {
  opacity: 0.9;
}

/* Contact Form */
.contact-form {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 40px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.form-group {
  margin-bottom: 20px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.9);
  color: #1a1a1a;
  font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  background: white;
}

.contact-form .btn {
  width: 100%;
  background: white;
  color: #f5576c;
}

.contact-form .btn:hover {
  background: #f8f9fa;
}

/* Footer */
.footer {
  background: #1a1a1a;
  color: white;
  padding: 60px 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-brand h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 15px;
}

.footer-brand p {
  opacity: 0.8;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.footer-links a {
  color: white;
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.footer-links a:hover {
  opacity: 1;
}

.footer-social {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.social-link {
  color: white;
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.social-link:hover {
  opacity: 1;
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  opacity: 0.6;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .hero-content .container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
  
  .hero-title {
    font-size: 3.5rem;
  }
  
  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .contact-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }
  
  .hero-cta {
    justify-content: center;
  }
  
  .visual-container {
    height: 350px;
  }
  
  .floating-card {
    padding: 20px;
  }
  
  .card-content h3 {
    font-size: 1rem;
  }
}

@media (max-width: 768px) {
  .hero-content .container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 30px;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .section-title {
    font-size: 2.5rem;
  }
  
  .about-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 30px;
  }
  
  .hero-cta {
    justify-content: center;
    flex-direction: column;
    gap: 16px;
  }
  
  .visual-container {
    height: 300px;
  }
  
  .floating-card {
    padding: 15px;
  }
  
  .card-content h3 {
    font-size: 0.9rem;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .contact-form {
    padding: 24px;
  }
  
  .floating-shapes {
    display: none;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .btn {
    padding: 12px 24px;
    font-size: 0.9rem;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .contact-form {
    padding: 20px;
  }
  
  .hero {
    padding: 60px 0;
  }
  
  .about, .projects, .contact {
    padding: 40px 0;
  }
  
  .floating-card {
    padding: 12px;
  }
  
  .card-content h3 {
    font-size: 0.8rem;
  }
}

@media (max-width: 360px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .btn {
    padding: 10px 20px;
    font-size: 0.85rem;
  }
  
  .container {
    padding: 0 16px;
  }
}
</style>


