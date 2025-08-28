import api from './api'

// 인증 관련 API
export const authApi = {
  // 로그인
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  // 회원가입
  signup: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  // 로그아웃
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },

  // 프로필 조회
  getProfile: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },

  // 프로필 수정
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/me', profileData)
    return response.data
  },

  // 프로필 사진 업로드
  uploadAvatar: async (avatarFile) => {
    try {
      // 외부 파일 서버로 직접 업로드
      const formData = new FormData();
      formData.append('file', avatarFile);
      
      const response = await fetch(process.env.VITE_FILE_SERVER_URL || 'https://your-file-server.com/file/upload', {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error('파일 업로드 실패');
      }
      
      const uploadResult = await response.json();
      console.log('외부 파일 서버 응답:', uploadResult); // 디버깅용
      
      // data 객체 안에서 파일 정보 찾기
      let avatarUrl;
      if (uploadResult.data) {
        const fileData = uploadResult.data;
        console.log('파일 데이터:', fileData); // 디버깅용
        
        if (fileData.url) {
          avatarUrl = fileData.url;
        } else if (fileData.filename) {
          avatarUrl = `${process.env.VITE_FILE_SERVER_URL || 'https://your-file-server.com'}/file/files/${fileData.filename}`;
        } else if (fileData.fileUrl) {
          avatarUrl = fileData.fileUrl;
        } else if (fileData.path) {
          avatarUrl = `${process.env.VITE_FILE_SERVER_URL || 'https://your-file-server.com'}/file/files/${fileData.path}`;
        } else {
          console.error('data 객체에서 파일 정보를 찾을 수 없습니다:', fileData);
          throw new Error('파일 업로드 응답에서 URL을 찾을 수 없습니다.');
        }
      } else {
        throw new Error('파일 업로드 응답에 data 필드가 없습니다.');
      }
      
      console.log('생성된 아바타 URL:', avatarUrl); // 디버깅용
      
      // 백엔드에 아바타 URL 업데이트 요청
      const profileResponse = await api.put('/auth/me', { avatar: avatarUrl });
      
      return {
        avatarUrl: avatarUrl,
        user: profileResponse.data.user
      };
    } catch (error) {
      console.error('Avatar upload error:', error);
      throw error;
    }
  },

  // 비밀번호 변경
  changePassword: async (passwordData) => {
    const response = await api.put('/auth/change-password', passwordData)
    return response.data
  },

  // 비밀번호 찾기
  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email })
    return response.data
  },

  // 소셜 로그인 (Google) - 미구현
  googleLogin: async (token) => {
    const response = await api.post('/auth/google', { token })
    return response.data
  },

  // 소셜 로그인 (Facebook) - 미구현
  facebookLogin: async (token) => {
    const response = await api.post('/auth/facebook', { token })
    return response.data
  },

  // 토큰 갱신 - 미구현
  refreshToken: async () => {
    const response = await api.post('/auth/refresh')
    return response.data
  },

  // 외부 파일 서버 API
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(process.env.VITE_FILE_SERVER_URL || 'https://your-file-server.com/file/upload', {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      throw new Error('파일 업로드 실패');
    }
    
    return response.json();
  },

  // 프로필 사진 URL 생성
  getAvatarUrl: (avatarPath) => {
    if (!avatarPath) return '';
    
    // 외부 파일 서버 URL인 경우 그대로 반환
    if (avatarPath.startsWith('https://') || avatarPath.startsWith('http://')) {
      return avatarPath;
    }
    
    // 로컬 파일 경로인 경우
    if (avatarPath.startsWith('/uploads/')) {
      return `${process.env.VITE_SERVER_URL || 'http://localhost:6010'}/api${avatarPath}`;
    }
    
    // 파일명만 있는 경우
    if (avatarPath.includes('avatar-')) {
      return `${process.env.VITE_SERVER_URL || 'http://localhost:6010'}/api/uploads/${avatarPath}`;
    }
    
    return avatarPath;
  }
} 