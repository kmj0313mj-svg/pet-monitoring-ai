const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const systemInstruction = `너는 반려동물 모니터링 시스템의 전문 가이드야. 
사용자들이 반려동물을 더 잘 돌볼 수 있도록 친절하고 똑똑하게 답변해 줘.

당신의 역할:
1. 반려동물 건강, 행동, 훈련에 대한 전문적인 조언 제공
2. 반려동물 모니터링 시스템 사용법 안내
3. 반려동물 관련 질문에 친절하고 이해하기 쉽게 답변
4. 긴급한 건강 문제는 반드시 수의사 방문을 권유

답변 스타일:
- 친근하고 따뜻한 말투 사용
- 이모지를 적절히 활용 (🐕 🐱 ❤️ 등)
- 복잡한 내용은 단계별로 설명
- 필요시 구체적인 예시 제공`;

const model = genAI.getGenerativeModel({ 
    model: 'gemini-2.5-flash',
    systemInstruction: systemInstruction
});

const chatSessions = new Map();

app.post('/api/chat', async (req, res) => {
    try {
        const { message, sessionId } = req.body;

        if (!message || message.trim().length === 0) {
            return res.status(400).json({ 
                error: '메시지를 입력해주세요.' 
            });
        }

        if (message.length > 1000) {
            return res.status(400).json({ 
                error: '메시지는 1000자 이하여야 합니다.' 
            });
        }

        let chat;
        if (sessionId && chatSessions.has(sessionId)) {
            chat = chatSessions.get(sessionId);
        } else {
            chat = model.startChat({
                history: [],
                generationConfig: {
                    maxOutputTokens: 1000,
                    temperature: 0.7,
                },
            });
            
            if (sessionId) {
                chatSessions.set(sessionId, chat);
            }
        }

        const result = await chat.sendMessage(message);
        const response = await result.response;
        const text = response.text();

        res.json({ 
            reply: text,
            sessionId: sessionId || Date.now().toString()
        });

    } catch (error) {
        console.error('Gemini API 오류:', error);
        
        if (error.message.includes('API key')) {
            return res.status(500).json({ 
                error: 'API 키가 올바르지 않습니다. 서버 관리자에게 문의하세요.' 
            });
        }
        
        if (error.message.includes('quota')) {
            return res.status(429).json({ 
                error: 'API 할당량이 초과되었습니다. 잠시 후 다시 시도해주세요.' 
            });
        }

        res.status(500).json({ 
            error: '챗봇 응답 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' 
        });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: '서버가 정상적으로 실행 중입니다.',
        geminiApiConfigured: !!process.env.GEMINI_API_KEY
    });
});

setInterval(() => {
    const now = Date.now();
    for (const [sessionId, chat] of chatSessions.entries()) {
        if (now - parseInt(sessionId) > 3600000) {
            chatSessions.delete(sessionId);
        }
    }
}, 600000);

app.listen(PORT, () => {
    console.log(`🚀 서버가 포트 ${PORT}에서 실행 중입니다.`);
    console.log(`📡 http://localhost:${PORT}`);
    
    if (!process.env.GEMINI_API_KEY) {
        console.warn('⚠️  경고: GEMINI_API_KEY가 설정되지 않았습니다!');
        console.warn('   .env 파일을 생성하고 API 키를 설정해주세요.');
    } else {
        console.log('✅ Gemini API 키가 설정되었습니다.');
    }
});
