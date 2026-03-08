# 🐾 반려동물 모니터링 시스템 (Gemini AI)

반려동물의 활동을 실시간으로 모니터링하고 Google Gemini AI 챗봇으로 상담할 수 있는 웹 애플리케이션입니다.

## ✨ 주요 기능

- 📹 실시간 카메라 모니터링
- 🤖 AI 챗봇 상담 (Google Gemini API)
- 📊 활동 기록 및 통계
- 📧 부재 시 이메일 알림
- 🎨 다크/라이트 테마 지원
- 📱 반응형 디자인

## 🚀 빠른 시작

### 필요 사항

- **Node.js** (v14 이상)
- **Google Gemini API 키** ([발급받기](https://aistudio.google.com/app/apikey))

### 설치 및 실행

```bash
# 1. 패키지 설치
npm install

# 2. 환경 변수 설정
# .env.example을 복사하여 .env 파일 생성
# Windows: copy .env.example .env
# Mac/Linux: cp .env.example .env

# 3. .env 파일에 Gemini API 키 입력
# GEMINI_API_KEY=your_api_key_here

# 4. 서버 시작
npm start

# 5. 브라우저에서 접속
# http://localhost:3000
```

📖 **자세한 설치 가이드는 [QUICKSTART.md](QUICKSTART.md)를 참조하세요.**

### Gemini API 키 설정

이 시스템은 **서버 기반 API 키**를 사용합니다.

**특징:**
- ✅ 사용자는 API 키 입력 불필요
- ✅ 서버에서 안전하게 관리
- ✅ 모든 사용자가 바로 챗봇 사용 가능
- ✅ `.env` 파일로 보안 관리

**설정 방법:**

1. `.env` 파일 생성
```bash
copy .env.example .env
```

2. `.env` 파일에 API 키 입력
```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

3. 서버 시작
```bash
npm start
```

⚠️ **보안 주의사항**: 
- `.env` 파일을 GitHub에 업로드하지 마세요 (`.gitignore`에 포함됨)
- API 키는 서버에서만 사용되며 클라이언트에 노출되지 않습니다

## 📁 프로젝트 구조

```
├── index.html              # 로그인 페이지
├── dashboard.html          # 대시보드
├── gallery.html           # 기록장
├── settings.html          # 설정 페이지
├── css/
│   └── style.css         # 스타일시트
├── js/
│   ├── auth.js           # 인증 로직
│   ├── config.js         # API 설정 (Git 제외)
│   ├── dashboard.js      # 대시보드 기능
│   ├── gallery.js        # 갤러리 기능
│   ├── settings.js       # 설정 관리
│   ├── storage.js        # 데이터 저장
│   └── theme.js          # 테마 관리
├── .gitignore            # Git 제외 파일
└── README.md             # 프로젝트 문서
```

## 🎯 사용 방법

### 1. 회원가입 및 로그인

- 초기 화면에서 회원가입
- 데모 계정: 아이디 `admin` / 비밀번호 `1234`

### 2. 대시보드

- 실시간 카메라 피드 확인
- 반려동물 상태 모니터링
- 화면 캡처 기능
- 음성 송출 기능
- AI 챗봇 상담 (구현 예정)

### 3. 기록장

- 반려동물 사진 관리
- 일기 작성 및 관리
- 날짜별 필터링

### 4. 설정

- 반려동물 정보 설정
- 알림 설정
- Gemini API 키 관리
- 테마 변경
- 비밀번호 변경

## 🤖 AI 챗봇 기능

Google Gemini 1.5 Flash 모델을 사용한 지능형 챗봇이 구현되어 있습니다:

### 주요 기능
- ✅ 실시간 대화형 AI 상담
- ✅ 반려동물 건강, 행동, 훈련 전문 조언
- ✅ 대화 맥락 유지 (세션 기반)
- ✅ 친근하고 전문적인 답변
- ✅ 로딩 상태 표시 ("입력 중...")
- ✅ 자동 스크롤 및 대화 내역 누적

### 사용 방법
1. 대시보드 접속
2. 하단 챗봇 섹션으로 스크롤
3. 💬 버튼으로 챗봇 열기/닫기
4. 질문 입력 후 전송 또는 Enter

### 질문 예시
- "강아지가 자꾸 짖어요. 어떻게 해야 하나요?"
- "고양이 사료 추천해주세요"
- "반려동물 건강 체크 방법 알려주세요"

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **AI**: Google Gemini 1.5 Flash API
- **Storage**: LocalStorage
- **Design**: 반응형 웹 디자인, 다크/라이트 테마
- **Libraries**: 
  - `@google/generative-ai` - Gemini API 클라이언트
  - `html2canvas` - 화면 캡처
  - `dotenv` - 환경 변수 관리
  - `cors` - CORS 설정

## 🔒 보안

### 중요 사항

- API 키를 코드에 직접 입력하지 마세요
- `.gitignore`에 민감한 파일이 포함되어 있는지 확인하세요
- GitHub에 푸시하기 전에 민감한 정보를 제거하세요
- 프로덕션 환경에서는 백엔드 API를 통해 Gemini API를 호출하세요

### LocalStorage 보안

- 사용자 데이터는 브라우저의 LocalStorage에 저장됩니다
- 민감한 정보는 암호화하여 저장하는 것을 권장합니다
- 공용 컴퓨터에서는 로그아웃 후 브라우저 데이터를 삭제하세요

## 📝 라이선스

이 프로젝트는 개인 학습 및 포트폴리오 목적으로 제작되었습니다.

## 🤝 기여

버그 리포트나 기능 제안은 이슈로 등록해주세요.

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 통해 연락해주세요.

---

Made with ❤️ for pet lovers
