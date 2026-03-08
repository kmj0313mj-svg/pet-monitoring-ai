# 🤖 Google Gemini API 설정 가이드

이 문서는 반려동물 모니터링 시스템에서 Google Gemini API를 설정하는 방법을 안내합니다.

## 📋 목차

1. [Gemini API 키 발급받기](#gemini-api-키-발급받기)
2. [API 키 설정 방법](#api-키-설정-방법)
3. [챗봇 구현 가이드](#챗봇-구현-가이드)
4. [보안 고려사항](#보안-고려사항)

## Gemini API 키 발급받기

### 1. Google AI Studio 접속

[Google AI Studio](https://aistudio.google.com/app/apikey)에 접속합니다.

### 2. Google 계정으로 로그인

Google 계정으로 로그인합니다. (없다면 새로 만들어야 합니다)

### 3. API 키 생성

1. "Get API Key" 또는 "Create API Key" 버튼 클릭
2. 새 프로젝트를 만들거나 기존 프로젝트 선택
3. API 키가 생성되면 안전한 곳에 복사해 둡니다

⚠️ **중요**: API 키는 다시 확인할 수 없으므로 안전하게 보관하세요!

### 4. 무료 할당량 확인

Gemini API 무료 플랜:
- 분당 15개 요청
- 일일 1,500개 요청
- 월간 1백만 토큰

개인 사용에는 충분한 할당량입니다.

## API 키 설정 방법

### 방법 1: 사용자별 API 키 (권장 ⭐)

각 사용자가 자신의 API 키를 입력하는 방식입니다.

**장점:**
- ✅ 가장 안전한 방법
- ✅ 각 사용자가 자신의 할당량 사용
- ✅ 서버 설정 불필요

**설정 방법:**
1. 웹사이트에 로그인
2. **설정** 페이지로 이동
3. "Gemini API 설정" 섹션에서 API 키 입력
4. 저장 버튼 클릭

API 키는 브라우저의 LocalStorage에만 저장되며, 서버로 전송되지 않습니다.

### 방법 2: 서버 API 키

모든 사용자가 동일한 API 키를 사용하는 방식입니다.

**장점:**
- ✅ 사용자가 API 키를 입력할 필요 없음
- ✅ 관리가 간편함

**단점:**
- ⚠️ API 할당량을 모든 사용자가 공유
- ⚠️ 보안 위험 (클라이언트에서 API 키 노출)

**설정 방법:**

1. `js/config.js` 파일 수정:

```javascript
const API_CONFIG = {
    GEMINI_API_KEY: 'your-actual-api-key-here',
    MODE: 'server'
};
```

2. `.gitignore`에 `js/config.js`가 포함되어 있는지 확인

⚠️ **경고**: 이 방법은 개발/테스트 용도로만 사용하세요!

### 방법 3: 백엔드 프록시 (프로덕션 권장 ⭐⭐⭐)

백엔드 서버를 통해 API를 호출하는 방식입니다.

**장점:**
- ✅ 가장 안전함
- ✅ API 키가 클라이언트에 노출되지 않음
- ✅ 요청 제한 및 로깅 가능
- ✅ 비용 관리 용이

**구현 예시 (Node.js + Express):**

```javascript
// server.js
const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        
        const result = await model.generateContent(message);
        const response = await result.response;
        const text = response.text();
        
        res.json({ reply: text });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000);
```

## 챗봇 구현 가이드

### 1. Gemini API SDK 추가

HTML 파일에 SDK를 추가합니다:

```html
<script type="importmap">
{
  "imports": {
    "@google/generative-ai": "https://esm.run/@google/generative-ai"
  }
}
</script>
```

### 2. 챗봇 JavaScript 작성

`js/chatbot.js` 파일 생성:

```javascript
import { GoogleGenerativeAI } from "@google/generative-ai";

class GeminiChatbot {
    constructor() {
        this.apiKey = this.getApiKey();
        this.genAI = null;
        this.model = null;
        this.chat = null;
        
        if (this.apiKey) {
            this.initialize();
        }
    }
    
    getApiKey() {
        // 설정에서 저장된 API 키 가져오기
        const savedKey = localStorage.getItem('geminiApiKey');
        if (savedKey) return savedKey;
        
        // config.js에서 서버 API 키 가져오기
        if (typeof API_CONFIG !== 'undefined' && API_CONFIG.GEMINI_API_KEY) {
            return API_CONFIG.GEMINI_API_KEY;
        }
        
        return null;
    }
    
    initialize() {
        this.genAI = new GoogleGenerativeAI(this.apiKey);
        this.model = this.genAI.getGenerativeModel({ 
            model: "gemini-pro",
            systemInstruction: "당신은 반려동물 전문가입니다. 반려동물의 건강, 행동, 훈련에 대해 친절하고 전문적인 조언을 제공합니다."
        });
        this.chat = this.model.startChat({
            history: [],
        });
    }
    
    async sendMessage(message) {
        if (!this.chat) {
            throw new Error('API 키가 설정되지 않았습니다. 설정 페이지에서 API 키를 입력해주세요.');
        }
        
        try {
            const result = await this.chat.sendMessage(message);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Gemini API 오류:', error);
            throw new Error('메시지 전송 중 오류가 발생했습니다.');
        }
    }
}

// 전역 챗봇 인스턴스
const chatbot = new GeminiChatbot();
```

### 3. UI 연동

대시보드에서 챗봇 사용:

```javascript
// dashboard.js에 추가
const chatbotSendBtn = document.getElementById('chatbotSendBtn');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotMessages = document.getElementById('chatbotMessages');

chatbotSendBtn.addEventListener('click', async () => {
    const message = chatbotInput.value.trim();
    if (!message) return;
    
    // 사용자 메시지 표시
    addMessage(message, 'user');
    chatbotInput.value = '';
    
    // 로딩 표시
    const loadingId = addLoadingMessage();
    
    try {
        // AI 응답 받기
        const reply = await chatbot.sendMessage(message);
        
        // 로딩 제거 및 응답 표시
        removeLoadingMessage(loadingId);
        addMessage(reply, 'bot');
    } catch (error) {
        removeLoadingMessage(loadingId);
        addMessage(error.message, 'bot', true);
    }
});

function addMessage(text, sender, isError = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? '👤' : '🤖';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    if (isError) {
        content.style.color = 'var(--danger)';
    }
    
    const p = document.createElement('p');
    p.textContent = text;
    content.appendChild(p);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatbotMessages.appendChild(messageDiv);
    
    // 스크롤 하단으로
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function addLoadingMessage() {
    const id = Date.now();
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chatbot-message bot-message';
    messageDiv.id = `loading-${id}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const loading = document.createElement('div');
    loading.className = 'message-loading';
    loading.innerHTML = '<span></span><span></span><span></span>';
    
    content.appendChild(loading);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatbotMessages.appendChild(messageDiv);
    
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    
    return id;
}

function removeLoadingMessage(id) {
    const element = document.getElementById(`loading-${id}`);
    if (element) {
        element.remove();
    }
}
```

## 보안 고려사항

### 1. API 키 보호

**절대 하지 말아야 할 것:**
- ❌ GitHub에 API 키 업로드
- ❌ 클라이언트 코드에 하드코딩
- ❌ 공개 저장소에 config.js 포함

**해야 할 것:**
- ✅ `.gitignore`에 config.js 추가
- ✅ 환경 변수 사용
- ✅ 백엔드 프록시 구현

### 2. 요청 제한

무한정 요청을 방지하기 위해:

```javascript
class RateLimiter {
    constructor(maxRequests, timeWindow) {
        this.maxRequests = maxRequests;
        this.timeWindow = timeWindow;
        this.requests = [];
    }
    
    canMakeRequest() {
        const now = Date.now();
        this.requests = this.requests.filter(
            time => now - time < this.timeWindow
        );
        
        if (this.requests.length >= this.maxRequests) {
            return false;
        }
        
        this.requests.push(now);
        return true;
    }
}

// 분당 10개 요청 제한
const limiter = new RateLimiter(10, 60000);
```

### 3. 입력 검증

사용자 입력을 항상 검증하세요:

```javascript
function validateMessage(message) {
    if (!message || message.trim().length === 0) {
        throw new Error('메시지를 입력해주세요.');
    }
    
    if (message.length > 500) {
        throw new Error('메시지는 500자 이하여야 합니다.');
    }
    
    return message.trim();
}
```

## 📚 추가 자료

- [Google Gemini API 문서](https://ai.google.dev/docs)
- [Gemini API 빠른 시작](https://ai.google.dev/tutorials/get_started_web)
- [API 키 관리 가이드](https://ai.google.dev/gemini-api/docs/api-key)

## 🆘 문제 해결

### API 키 오류

```
Error: API key not valid
```

**해결 방법:**
1. API 키가 올바른지 확인
2. Google AI Studio에서 API 키 재생성
3. 브라우저 캐시 삭제 후 재시도

### 할당량 초과

```
Error: Resource has been exhausted
```

**해결 방법:**
1. 무료 할당량 확인 (분당 15개, 일일 1,500개)
2. 요청 빈도 줄이기
3. 유료 플랜 고려

### CORS 오류

```
Access to fetch has been blocked by CORS policy
```

**해결 방법:**
1. 백엔드 프록시 사용
2. 브라우저 확장 프로그램 사용 (개발 시에만)

---

문제가 계속되면 [Google AI 지원](https://ai.google.dev/support)에 문의하세요.
