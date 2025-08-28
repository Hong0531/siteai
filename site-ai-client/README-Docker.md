# 🐳 Docker 배포 가이드

## 📋 배포 구성

### 프로덕션 환경
- **프론트엔드**: nginx:80 - 정적 파일 서빙
- **백엔드 API**: localhost:6010 - Node.js 서버
- **데이터베이스**: localhost:3306 - MySQL

### 개발 환경
- **프론트엔드**: localhost:6011 - Quasar 개발 서버
- **백엔드 API**: localhost:6010 - Node.js 서버
- **데이터베이스**: localhost:3306 - MySQL

## 🚀 실행 방법

### 1. 프로덕션 배포
```bash
# 전체 서비스 실행
docker-compose up -d

# 개별 서비스 실행
docker-compose up -d nginx
docker-compose up -d app
docker-compose up -d db
```

### 2. 개발 환경
```bash
# 데이터베이스만 실행
docker-compose up -d db

# 프론트엔드 개발 서버 실행
npm run dev
```

## 🌐 접속 URL

### 프로덕션
- **프론트엔드**: http://localhost:80
- **백엔드 API**: http://localhost:6010/api

### 개발
- **프론트엔드**: http://localhost:6011
- **백엔드 API**: http://localhost:6010/api

## ⚙️ 환경 변수 설정

`.env` 파일을 생성하고 다음 변수들을 설정하세요:

```bash
# 서버 설정
SERVER_URL=http://localhost:6010
DB_HOST=localhost
DB_PORT=3306
DB_NAME=site_ai_server
DB_USER=root
DB_PASS=your_secure_password

# JWT 설정
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters
JWT_EXPIRES_IN=7d
```

## 🔒 보안 주의사항

1. **환경 변수**: `.env` 파일을 Git에 커밋하지 마세요
2. **데이터베이스**: 강력한 비밀번호를 사용하세요
3. **JWT**: 최소 32자 이상의 복잡한 시크릿을 사용하세요
4. **포트**: 프로덕션에서는 기본 포트를 변경하는 것을 고려하세요

## 📝 로그 확인

```bash
# 전체 로그
docker-compose logs

# 특정 서비스 로그
docker-compose logs nginx
docker-compose logs app
docker-compose logs db
```

## 🛠️ 문제 해결

### 포트 충돌
```bash
# 포트 사용 중인 프로세스 확인
netstat -tulpn | grep :6010
netstat -tulpn | grep :6011

# 프로세스 종료
sudo kill -9 <PID>
```

### 컨테이너 재시작
```bash
# 전체 재시작
docker-compose restart

# 개별 재시작
docker-compose restart nginx
docker-compose restart app
```
