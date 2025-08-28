# 🌐 SaaS Web Builder - Client

템플릿 기반 웹사이트를 빠르게 제작하는 SaaS 플랫폼의 **프론트엔드 저장소 (Vue 3 + Quasar)** 입니다.

> 🎯 목적: 빠른 납품과 유지보수를 위한 템플릿 시스템 + 플러그인 구조

---

## ⚙️ 기술 스택

| 구성 | 기술 |
|------|------|
| **프레임워크** | [Vue 3](https://vuejs.org/) |
| **UI 라이브러리** | [Quasar Framework](https://quasar.dev/) |
| **상태관리** | [Pinia](https://pinia.vuejs.org/) |
| **라우팅** | Vue Router |
| **스타일링** | Quasar 기본 스타일 (SCSS 기반) |
| **빌드 툴** | Vite (Quasar CLI 기반) |

---

## 📦 설치 및 실행

```bash
# 1. 패키지 설치
npm install                # 또는 bun install

# 2. 개발 서버 실행
npm run dev               # 또는 quasar dev

# 3. 빌드
npm run build             # 또는 quasar build
```

---

## 🗂️ 프로젝트 구조

```
client/
├── src/
│   ├── assets/           # 이미지, 아이콘 등
│   ├── boot/             # 초기화 로직 (auth, axios 등)
│   ├── components/       # UI 컴포넌트
│   ├── layouts/          # 전체 레이아웃 (Header/Footer 포함)
│   ├── pages/            # 실제 화면 단위
│   ├── router/           # Vue Router 설정
│   ├── stores/           # Pinia 스토어
│   └── services/         # API 서비스
├── public/               # 정적 파일
├── quasar.config.js      # Quasar 전역 설정
└── package.json          # 의존성 및 스크립트
```

---

## 🔒 보안 가이드라인

### 환경 변수 관리
- `.env` 파일을 `.gitignore`에 추가하여 민감한 정보가 저장소에 커밋되지 않도록 함
- API 키, 비밀번호 등은 환경 변수로 관리
- 프로덕션 환경에서는 환경 변수를 안전하게 설정

### API 보안
- 모든 API 요청은 HTTPS를 통해 전송
- 인증이 필요한 엔드포인트에 대한 적절한 권한 검증
- CORS 설정을 프로덕션 환경에 맞게 구성

### 의존성 보안
- 정기적으로 `npm audit` 실행하여 보안 취약점 확인
- 알려진 보안 이슈가 있는 패키지 버전 업데이트
- 프로덕션 빌드 시 개발 의존성 제외

---

## 🧩 모듈 시스템

- ✅ 템플릿 커스터마이징 가능 (색상, 레이아웃, 컴포넌트 조합)
- ✅ 플러그인 방식으로 기능 추가 (예약, 리뷰, 멤버십 등)
- ✅ 유지보수 가능한 구조 (모듈 분리 + 재사용성)

---

## 📈 향후 계획

- [ ] Quasar Dark Mode 지원
- [ ] 템플릿 기반 CLI 생성기 제작
- [ ] SSR 모드 대응 및 SEO 강화
- [ ] 업종별 UI 스킨 자동 생성
- [ ] 보안 강화 및 취약점 점검

---

## 📝 라이선스

이 프로젝트는 비공개 SaaS 사업 기반의 프론트엔드 코드로,
별도 허가 없이 복제·배포·상업적 이용을 금합니다.

---

## 🚨 보안 이슈 신고

보안 취약점을 발견하신 경우, 즉시 개발팀에 연락해주세요.
공개적으로 이슈를 등록하지 마시고, 비공개 채널을 통해 연락해주세요.