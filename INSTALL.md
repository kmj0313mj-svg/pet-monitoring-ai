# 📦 설치 가이드

## 필수 라이브러리 설치 명령어

### 1. Node.js 패키지 설치

프로젝트 루트 디렉토리에서 다음 명령어를 실행하세요:

```bash
npm install
```

이 명령어는 `package.json`에 정의된 모든 의존성을 자동으로 설치합니다.

### 2. 설치되는 패키지 목록

#### 프로덕션 의존성

```bash
# Express - 웹 서버 프레임워크
npm install express@^4.18.2

# Google Generative AI - Gemini API 클라이언트
npm install @google/generative-ai@^0.21.0

# dotenv - 환경 변수 관리
npm install dotenv@^16.3.1

# CORS - Cross-Origin Resource Sharing 설정
npm install cors@^2.8.5
```

#### 개발 의존성

```bash
# nodemon - 개발 시 자동 재시작
npm install --save-dev nodemon@^3.0.2
```

### 3. 개별 설치 (선택사항)

모든 패키지를 한 번에 설치하려면:

```bash
npm install express @google/generative-ai dotenv cors
npm install --save-dev nodemon
```

## 환경 설정

### 1. .env 파일 생성

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# Windows (CMD)
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

### 2. .env 파일 편집

텍스트 에디터로 `.env` 파일을 열고 다음 내용을 입력:

```env
# Gemini API 키 (필수)
GEMINI_API_KEY=여기에_실제_API_키_입력

# 서버 포트 (선택사항, 기본값: 3000)
PORT=3000
```

### 3. Gemini API 키 발급

1. [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. "Create API Key" 또는 "Get API Key" 클릭
4. 생성된 API 키를 복사하여 `.env` 파일에 붙여넣기

## 실행 명령어

### 프로덕션 모드

```bash
npm start
```

### 개발 모드 (자동 재시작)

```bash
npm run dev
```

### 서버 상태 확인

```bash
# curl 사용
curl http://localhost:3000/api/health

# 또는 브라우저에서
# http://localhost:3000/api/health
```

## 패키지 버전 정보

| 패키지 | 버전 | 용도 |
|--------|------|------|
| express | ^4.18.2 | 웹 서버 |
| @google/generative-ai | ^0.21.0 | Gemini API |
| dotenv | ^16.3.1 | 환경 변수 |
| cors | ^2.8.5 | CORS 설정 |
| nodemon | ^3.0.2 | 자동 재시작 (개발) |

## 문제 해결

### npm install 오류

**오류: EACCES 권한 오류**
```bash
# Mac/Linux
sudo npm install

# 또는 npm 권한 수정 (권장)
# https://docs.npmjs.com/resolving-eacces-permissions-errors
```

**오류: 네트워크 연결 실패**
```bash
# npm 레지스트리 확인
npm config get registry

# 레지스트리 재설정
npm config set registry https://registry.npmjs.org/
```

**오류: 캐시 문제**
```bash
# npm 캐시 삭제
npm cache clean --force

# 재설치
npm install
```

### 패키지 업데이트

**모든 패키지 최신 버전으로 업데이트:**
```bash
# 업데이트 가능한 패키지 확인
npm outdated

# 업데이트 실행
npm update

# 또는 특정 패키지만 업데이트
npm update express
```

**메이저 버전 업데이트:**
```bash
# npm-check-updates 설치
npm install -g npm-check-updates

# 업데이트 가능한 버전 확인
ncu

# package.json 업데이트
ncu -u

# 업데이트된 패키지 설치
npm install
```

## 프로젝트 구조

```
반려동물-모니터링/
├── node_modules/          # 설치된 패키지 (자동 생성)
├── css/
│   └── style.css
├── js/
│   ├── auth.js
│   ├── chatbot.js         # 챗봇 클라이언트
│   ├── config.js
│   ├── dashboard.js
│   ├── gallery.js
│   ├── settings.js
│   ├── storage.js
│   └── theme.js
├── .env                   # 환경 변수 (생성 필요)
├── .env.example           # 환경 변수 예시
├── .gitignore
├── dashboard.html
├── gallery.html
├── GEMINI_SETUP.md
├── index.html
├── INSTALL.md             # 이 파일
├── package.json           # 패키지 정보
├── package-lock.json      # 패키지 잠금 파일 (자동 생성)
├── QUICKSTART.md
├── README.md
├── server.js              # Express 서버
└── settings.html
```

## 추가 도구 (선택사항)

### PM2 - 프로덕션 프로세스 관리

```bash
# PM2 전역 설치
npm install -g pm2

# 서버 시작
pm2 start server.js --name pet-monitoring

# 서버 상태 확인
pm2 status

# 로그 확인
pm2 logs pet-monitoring

# 서버 재시작
pm2 restart pet-monitoring

# 서버 중지
pm2 stop pet-monitoring
```

### ESLint - 코드 품질 검사

```bash
# ESLint 설치
npm install --save-dev eslint

# ESLint 초기화
npx eslint --init

# 코드 검사
npx eslint server.js
```

## 시스템 요구사항

- **Node.js**: v14.0.0 이상 (권장: v18 LTS)
- **npm**: v6.0.0 이상
- **메모리**: 최소 512MB RAM
- **디스크**: 최소 100MB 여유 공간

## 브라우저 호환성

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 다음 단계

설치가 완료되면 [QUICKSTART.md](QUICKSTART.md)를 참조하여 서버를 실행하세요.

---

문제가 발생하면 이슈를 등록해주세요.
