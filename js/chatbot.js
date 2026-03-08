class GeminiChatbot {
    constructor() {
        this.apiUrl = 'http://localhost:3000/api/chat';
        this.sessionId = this.generateSessionId();
        this.isProcessing = false;
        this.messageHistory = [];
        
        this.initializeUI();
    }
    
    generateSessionId() {
        return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    
    initializeUI() {
        const chatbotInput = document.getElementById('chatbotInput');
        const chatbotSendBtn = document.getElementById('chatbotSendBtn');
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbotContainer = document.getElementById('chatbotContainer');
        
        if (chatbotInput) {
            chatbotInput.disabled = false;
            chatbotInput.placeholder = '메시지를 입력하세요...';
        }
        
        if (chatbotSendBtn) {
            chatbotSendBtn.disabled = false;
            chatbotSendBtn.addEventListener('click', () => this.handleSendMessage());
        }
        
        if (chatbotInput) {
            chatbotInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.handleSendMessage();
                }
            });
        }
        
        if (chatbotToggle && chatbotContainer) {
            chatbotToggle.addEventListener('click', () => {
                chatbotContainer.classList.toggle('collapsed');
            });
        }
        
        this.addWelcomeMessage();
    }
    
    addWelcomeMessage() {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (!messagesContainer) return;
        
        messagesContainer.innerHTML = '';
        
        this.addMessage(
            '안녕하세요! 🐾 반려동물 모니터링 시스템의 AI 가이드입니다.\n\n' +
            '반려동물 건강, 행동, 훈련 등 무엇이든 물어보세요!\n' +
            '친절하고 전문적으로 답변해드리겠습니다. 😊',
            'bot'
        );
    }
    
    async handleSendMessage() {
        const chatbotInput = document.getElementById('chatbotInput');
        const message = chatbotInput.value.trim();
        
        if (!message || this.isProcessing) return;
        
        chatbotInput.value = '';
        
        this.addMessage(message, 'user');
        
        const loadingId = this.addLoadingMessage();
        this.isProcessing = true;
        this.setInputState(false);
        
        try {
            const reply = await this.sendMessageToAPI(message);
            this.removeLoadingMessage(loadingId);
            this.addMessage(reply, 'bot');
            
            this.messageHistory.push(
                { role: 'user', content: message },
                { role: 'bot', content: reply }
            );
            
        } catch (error) {
            this.removeLoadingMessage(loadingId);
            this.addMessage(
                `죄송합니다. 오류가 발생했습니다: ${error.message}\n\n` +
                '잠시 후 다시 시도해주세요. 🙏',
                'bot',
                true
            );
        } finally {
            this.isProcessing = false;
            this.setInputState(true);
            chatbotInput.focus();
        }
    }
    
    async sendMessageToAPI(message) {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    sessionId: this.sessionId
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || '서버 오류가 발생했습니다.');
            }
            
            const data = await response.json();
            return data.reply;
            
        } catch (error) {
            if (error.message.includes('Failed to fetch')) {
                throw new Error('서버에 연결할 수 없습니다. 서버가 실행 중인지 확인해주세요.');
            }
            throw error;
        }
    }
    
    addMessage(text, sender, isError = false) {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (!messagesContainer) return;
        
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
        
        const lines = text.split('\n');
        lines.forEach((line, index) => {
            const p = document.createElement('p');
            p.textContent = line;
            if (index > 0) {
                p.style.marginTop = '8px';
            }
            content.appendChild(p);
        });
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        messagesContainer.appendChild(messageDiv);
        
        this.scrollToBottom();
    }
    
    addLoadingMessage() {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (!messagesContainer) return null;
        
        const id = `loading-${Date.now()}`;
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot-message';
        messageDiv.id = id;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = '🤖';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const loading = document.createElement('div');
        loading.className = 'message-loading';
        loading.innerHTML = '<span></span><span></span><span></span>';
        
        const loadingText = document.createElement('p');
        loadingText.textContent = '입력 중...';
        loadingText.style.fontSize = '0.85rem';
        loadingText.style.color = 'var(--text-secondary)';
        loadingText.style.marginTop = '8px';
        
        content.appendChild(loading);
        content.appendChild(loadingText);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        messagesContainer.appendChild(messageDiv);
        
        this.scrollToBottom();
        
        return id;
    }
    
    removeLoadingMessage(id) {
        if (!id) return;
        const element = document.getElementById(id);
        if (element) {
            element.remove();
        }
    }
    
    setInputState(enabled) {
        const chatbotInput = document.getElementById('chatbotInput');
        const chatbotSendBtn = document.getElementById('chatbotSendBtn');
        
        if (chatbotInput) {
            chatbotInput.disabled = !enabled;
        }
        if (chatbotSendBtn) {
            chatbotSendBtn.disabled = !enabled;
        }
    }
    
    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }
    
    clearHistory() {
        this.messageHistory = [];
        this.sessionId = this.generateSessionId();
        this.addWelcomeMessage();
    }
}

let chatbotInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('dashboard')) {
        chatbotInstance = new GeminiChatbot();
        
        console.log('✅ Gemini 챗봇이 초기화되었습니다.');
        console.log('💡 서버가 실행 중이어야 챗봇이 작동합니다.');
        console.log('   npm start 명령어로 서버를 실행하세요.');
    }
});
