# 🚀 빠른 시작 가이드

이 문서는 반려동물 모니터링 시스템을 빠르게 설정하고 실행하는 방법을 안내합니다.

## 📋 사전 요구사항

- **Node.js** (v14 이상) - [다운로드](https://nodejs.org/)
- **Gemini API 키** - [발급받기](https://aistudio.google.com/app/apikey)

## 🔧 설치 및 설정

### 1. 프로젝트 다운로드

프로젝트 폴더로 이동합니다.

### 2. 필요한 패키지 설치

터미널에서 다음 명령어를 실행하세요:

```bash
npm install
```

설치되는 패키지:
- `express` - 웹 서버
- `@google/generative-ai` - Gemini API 클라이언트
- `dotenv` - 환경 변수 관리
- `cors` - CORS 설정
- `nodemon` - 개발 시 자동 재시작 (개발 의존성)

### 3. 환경 변수 설정

`.env.example` 파일을 복사하여 `.env` 파일을 생성합니다:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Windows (CMD):**
```cmd
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

### 4. API 키 설정

`.env` 파일을 텍스트 에디터로 열고 Gemini API 키를 입력합니다:

```env
GEMINI_API_KEY=여기에_실제_API_키_입력
PORT=3000
```

**Gemini API 키 발급 방법:**
1. [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. "Create API Key" 버튼 클릭
4. 생성된 API 키 복사

## 🎯 실행

### 서버 시작

**프로덕션 모드:**
```bash
npm start
```

**개발 모드 (자동 재시작):**
```bash
npm run dev
```

서버가 성공적으로 시작되면 다음과 같은 메시지가 표시됩니다:

```
🚀 서버가 포트 3000에서 실행 중입니다.
📡 http://localhost:3000
✅ Gemini API 키가 설정되었습니다.
```

### 웹사이트 접속

브라우저에서 다음 주소로 접속합니다:

```
http://localhost:3000
```

## 🎮 사용 방법

### 1. 로그인

- **데모 계정**: 아이디 `admin` / 비밀번호 `1234`
- 또는 새로 회원가입

### 2. 대시보드

- 실시간 모니터링 화면 확인
- 화면 캡처 기능 사용
- 음성 송출 테스트

### 3. AI 챗봇 사용

1. 대시보드 하단의 챗봇 섹션으로 스크롤
2. 💬 버튼을 클릭하여 챗봇 열기/닫기
3. 메시지 입력 후 전송 버튼 클릭 또는 Enter 키
4. AI가 답변을 생성하는 동안 "입력 중..." 표시
5. 대화 내역이 자동으로 누적됨

**챗봇 질문 예시:**
- "강아지가 자꾸 짖어요. 어떻게 해야 하나요?"
- "고양이 사료 추천해주세요"
- "반려동물 건강 체크 방법 알려주세요"
- "이 시스템 사용법을 알려주세요"

### 4. 기록장

- 캡처한 사진 확인
- 일기 작성 및 관리
- 날짜별 필터링

### 5. 설정

- 반려동물 정보 입력
- 알림 설정
- 테마 변경 (다크/라이트)

## 🔍 서버 상태 확인

서버가 정상적으로 실행 중인지 확인하려면:

```bash
curl http://localhost:3000/api/health
```

또는 브라우저에서 직접 접속:
```
http://localhost:3000/api/health
```

정상 응답:
```json
{
  "status": "ok",
  "message": "서버가 정상적으로 실행 중입니다.",
  "geminiApiConfigured": true
}
```

## ⚠️ 문제 해결

### 서버가 시작되지 않는 경우

**1. 포트가 이미 사용 중**
```
Error: listen EADDRINUSE: address already in use :::3000
```

해결 방법:
- `.env` 파일에서 다른 포트 번호로 변경 (예: `PORT=3001`)
- 또는 3000번 포트를 사용 중인 프로세스 종료

**2. API 키 오류**
```
⚠️  경고: GEMINI_API_KEY가 설정되지 않았습니다!
```

해결 방법:
- `.env` 파일이 존재하는지 확인
- `.env` 파일에 올바른 API 키가 입력되었는지 확인
- 서버 재시작

**3. 패키지 설치 오류**

해결 방법:
```bash
# 캐시 삭제 후 재설치
npm cache clean --force
npm install
```

### 챗봇이 작동하지 않는 경우

**1. 서버 연결 오류**
```
서버에 연결할 수 없습니다. 서버가 실행 중인지 확인해주세요.
```

해결 방법:
- 서버가 실행 중인지 확인 (`npm start`)
- 브라우저 콘솔에서 오류 확인 (F12)

**2. API 할당량 초과**
```
API 할당량이 초과되었습니다. 잠시 후 다시 시도해주세요.
```

해결 방법:
- 무료 플랜: 분당 15개, 일일 1,500개 요청 제한
- 잠시 대기 후 재시도
- 필요시 유료 플랜 고려

**3. CORS 오류**

해결 방법:
- 서버가 `http://localhost:3000`에서 실행 중인지 확인
- 다른 포트를 사용하는 경우 `js/chatbot.js`의 `apiUrl` 수정

## 📱 모바일에서 테스트

같은 네트워크의 모바일 기기에서 테스트하려면:

1. 컴퓨터의 로컬 IP 주소 확인
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig` 또는 `ip addr`

2. 모바일 브라우저에서 접속
   ```
   http://[컴퓨터_IP]:3000
   ```
   예: `http://192.168.0.100:3000`

## 🛑 서버 종료

터미널에서 `Ctrl + C` (Windows/Mac/Linux)

## 📚 추가 문서

- [README.md](README.md) - 프로젝트 전체 개요
- [GEMINI_SETUP.md](GEMINI_SETUP.md) - Gemini API 상세 설정
- [.env.example](.env.example) - 환경 변수 예시

## 💡 팁

1. **개발 중에는 `npm run dev` 사용**
   - 코드 변경 시 자동으로 서버 재시작
   - 더 빠른 개발 가능

2. **API 키 보안**
   - `.env` 파일을 절대 GitHub에 업로드하지 마세요
   - `.gitignore`에 이미 포함되어 있습니다

3. **대화 세션**
   - 챗봇은 대화 맥락을 기억합니다
   - 페이지 새로고침 시 대화 내역 초기화

4. **성능 최적화**
   - 메시지는 1000자 이하로 제한
   - 너무 빈번한 요청은 자제

## 🎉 완료!

이제 반려동물 모니터링 시스템을 사용할 준비가 되었습니다!

질문이나 문제가 있으면 이슈를 등록해주세요.
