# 📁 파일 서버 설정 가이드

## 🎯 개요

이 프로젝트는 외부 파일 서버를 사용하여 이미지, 문서 등의 파일을 관리할 수 있습니다. 
필요에 따라 자체 파일 서버를 구축하거나 기존 서비스를 사용할 수 있습니다.

## 🔧 설정 방법

### 1. 환경 변수 설정

#### 서버 측 (.env)
```bash
# 파일 서버 URL 설정
FILE_SERVER_URL=https://your-file-server.com

# 또는 로컬 파일 시스템 사용시:
FILE_SERVER_URL=http://localhost:6010
```

#### 클라이언트 측 (.env)
```bash
# 파일 서버 URL 설정
VITE_FILE_SERVER_URL=https://your-file-server.com

# 또는 로컬 파일 시스템 사용시:
VITE_FILE_SERVER_URL=http://localhost:6010
```

### 2. 파일 서버 API 요구사항

파일 서버는 다음 API 엔드포인트를 제공해야 합니다:

#### 파일 업로드
```
POST /file/upload
Content-Type: multipart/form-data

Response: {
  "success": true,
  "filename": "uploaded_file.jpg",
  "path": "/uploads/uploaded_file.jpg"
}
```

#### 파일 목록 조회
```
GET /file/files

Response: [
  {
    "filename": "file1.jpg",
    "path": "/uploads/file1.jpg",
    "size": 1024,
    "uploadedAt": "2024-01-01T00:00:00Z"
  }
]
```

#### 파일 삭제
```
DELETE /file/files/{filename}

Response: {
  "success": true,
  "message": "파일이 삭제되었습니다."
}
```

## 🚀 파일 서버 옵션

### 1. 자체 파일 서버 구축

#### Node.js + Express 예시
```javascript
const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });

// 파일 업로드
app.post('/file/upload', upload.single('file'), (req, res) => {
  res.json({
    success: true,
    filename: req.file.filename,
    path: `/uploads/${req.file.filename}`
  });
});

// 파일 목록
app.get('/file/files', (req, res) => {
  // 파일 목록 로직
});

// 파일 삭제
app.delete('/file/files/:filename', (req, res) => {
  // 파일 삭제 로직
});

app.listen(3000);
```

### 2. 클라우드 서비스 사용

#### AWS S3
```bash
FILE_SERVER_URL=https://your-bucket.s3.amazonaws.com
```

#### Google Cloud Storage
```bash
FILE_SERVER_URL=https://storage.googleapis.com/your-bucket
```

#### Azure Blob Storage
```bash
FILE_SERVER_URL=https://your-account.blob.core.windows.net/your-container
```

### 3. 오픈소스 솔루션

#### MinIO (S3 호환)
```bash
FILE_SERVER_URL=http://localhost:9000
```

#### SeaweedFS
```bash
FILE_SERVER_URL=http://localhost:8080
```

## 🔒 보안 고려사항

### 1. 파일 업로드 제한
- 파일 크기 제한
- 파일 타입 검증
- 악성 파일 스캔

### 2. 접근 제어
- 인증 및 권한 검증
- CORS 설정
- Rate limiting

### 3. 파일 저장
- 안전한 파일명 생성
- 디렉토리 트래버설 방지
- 백업 및 복구

## 📝 사용 예시

### 1. 프로필 사진 업로드
```javascript
// 클라이언트
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch(`${process.env.VITE_FILE_SERVER_URL}/file/upload`, {
  method: 'POST',
  body: formData
});

const result = await response.json();
console.log('업로드된 파일:', result.filename);
```

### 2. 이미지 URL 생성
```javascript
// 서버
const avatarUrl = getAvatarUrl(avatarPath);

function getAvatarUrl(avatarPath) {
  if (avatarPath.startsWith('https://') || avatarPath.startsWith('http://')) {
    return avatarPath; // 외부 URL
  }
  
  // 로컬 파일
  return `${process.env.SERVER_URL}/api/uploads/${avatarPath}`;
}
```

## 🛠️ 문제 해결

### 1. 파일 업로드 실패
- 파일 서버 URL 확인
- 네트워크 연결 상태 확인
- 파일 크기 및 타입 제한 확인

### 2. 이미지 표시 안됨
- 파일 경로 확인
- CORS 설정 확인
- 파일 권한 확인

### 3. 성능 이슈
- CDN 사용 고려
- 이미지 압축 및 최적화
- 캐싱 전략 수립

## 📚 추가 리소스

- [Multer 문서](https://github.com/expressjs/multer)
- [AWS S3 SDK](https://aws.amazon.com/sdk-for-javascript/)
- [MinIO 문서](https://docs.min.io/)
- [파일 업로드 보안 가이드](https://owasp.org/www-community/vulnerabilities/Unrestricted_File_Upload)

---

**⚠️ 주의**: 파일 서버 설정 시 보안을 고려하여 적절한 인증 및 권한 제어를 구현하세요.
