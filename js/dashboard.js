document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = theme.toggle();
            themeToggle.textContent = next === theme.DARK ? '🌙' : '☀️';
        });
        themeToggle.textContent = theme.get() === theme.DARK ? '🌙' : '☀️';
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('로그아웃 하시겠습니까?')) {
                auth.logout();
            }
        });
    }
    
    simulatePetStatus();
    
    const voiceSendBtn = document.getElementById('voiceSendBtn');
    const voiceInput = document.getElementById('voiceInput');
    
    if (voiceSendBtn && voiceInput) {
        voiceSendBtn.addEventListener('click', () => {
            const text = voiceInput.value.trim();
            if (text) {
                speakText(text);
                voiceInput.value = '';
            }
        });
        
        voiceInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                voiceSendBtn.click();
            }
        });
    }
    
    const captureBtn = document.getElementById('captureBtn');
    if (captureBtn) {
        captureBtn.addEventListener('click', captureScreen);
    }
    
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    
    if (chatbotToggle && chatbotContainer) {
        chatbotToggle.addEventListener('click', () => {
            chatbotContainer.classList.toggle('collapsed');
        });
    }
    
    loadRecentPhotos();
    loadRecentDiaries();
});

function simulatePetStatus() {
    const statusBadge = document.getElementById('statusBadge');
    const statusIcon = document.getElementById('statusIcon');
    const statusText = document.getElementById('statusText');
    const statusTime = document.getElementById('statusTime');
    
    if (!statusBadge) return;
    
    setInterval(() => {
        const isPetDetected = Math.random() > 0.3;
        
        if (isPetDetected) {
            statusBadge.className = 'status-badge pet-detected';
            statusIcon.textContent = '🟢';
            statusText.textContent = '반려동물 있음';
        } else {
            statusBadge.className = 'status-badge pet-absent';
            statusIcon.textContent = '🔴';
            statusText.textContent = '반려동물 없음';
        }
        
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        statusTime.textContent = `⏱ 마지막 감지 시간: ${timeStr}`;
    }, 5000);
}

function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        
        speechSynthesis.speak(utterance);
        
        alert(`음성 송출: "${text}"\n\n브라우저에서 음성이 재생됩니다.`);
    } else {
        alert('이 브라우저는 음성 합성을 지원하지 않습니다.');
    }
}

async function captureScreen() {
    const captureArea = document.getElementById('captureArea');
    
    if (!captureArea) {
        alert('캡처할 영역을 찾을 수 없습니다.');
        return;
    }
    
    try {
        const canvas = await html2canvas(captureArea, {
            backgroundColor: '#0f172a',
            scale: 2
        });
        
        const imageData = canvas.toDataURL('image/png');
        
        const link = document.createElement('a');
        const now = new Date();
        const filename = `capture_${now.getFullYear()}${(now.getMonth()+1).toString().padStart(2,'0')}${now.getDate().toString().padStart(2,'0')}_${now.getHours().toString().padStart(2,'0')}${now.getMinutes().toString().padStart(2,'0')}.png`;
        link.download = filename;
        link.href = imageData;
        link.click();
        
        storage.saveCapture(imageData, '대시보드 캡처');
        
        loadRecentPhotos();
        
        alert('화면이 캡처되어 다운로드 및 기록장에 저장되었습니다!');
    } catch (error) {
        console.error('캡처 오류:', error);
        alert('화면 캡처 중 오류가 발생했습니다.');
    }
}

function loadRecentPhotos() {
    const recentPhotos = document.getElementById('recentPhotos');
    if (!recentPhotos) return;
    
    const captures = storage.getCaptures();
    
    if (captures.length === 0) {
        recentPhotos.innerHTML = `
            <div class="empty-state-mini">
                <span class="empty-icon-mini">🖼️</span>
                <p>저장된 사진이 없습니다</p>
            </div>
        `;
        return;
    }
    
    const recentCaptures = captures.sort((a, b) => b.id - a.id).slice(0, 4);
    
    recentPhotos.innerHTML = '';
    recentCaptures.forEach(capture => {
        const item = document.createElement('div');
        item.className = 'recent-photo-item';
        item.onclick = () => window.location.href = 'gallery.html';
        
        const img = document.createElement('img');
        img.src = capture.imageData;
        img.alt = '캡처 이미지';
        
        const info = document.createElement('div');
        info.className = 'recent-photo-info';
        const date = new Date(capture.timestamp);
        info.textContent = formatDate(date);
        
        item.appendChild(img);
        item.appendChild(info);
        recentPhotos.appendChild(item);
    });
}

function loadRecentDiaries() {
    const recentDiaries = document.getElementById('recentDiaries');
    if (!recentDiaries) return;
    
    const diaries = storage.getDiaries();
    
    if (diaries.length === 0) {
        recentDiaries.innerHTML = `
            <div class="empty-state-mini">
                <span class="empty-icon-mini">📝</span>
                <p>작성된 일기가 없습니다</p>
            </div>
        `;
        return;
    }
    
    const recentDiaryList = diaries.sort((a, b) => b.id - a.id).slice(0, 3);
    
    recentDiaries.innerHTML = '';
    recentDiaryList.forEach(diary => {
        const item = document.createElement('div');
        item.className = 'recent-diary-item';
        item.onclick = () => window.location.href = 'gallery.html';
        
        const title = document.createElement('div');
        title.className = 'recent-diary-title';
        title.textContent = diary.title || '제목 없음';
        
        const content = document.createElement('div');
        content.className = 'recent-diary-content';
        content.textContent = diary.content;
        
        const date = document.createElement('div');
        date.className = 'recent-diary-date';
        const diaryDate = new Date(diary.timestamp);
        date.textContent = formatDate(diaryDate);
        
        item.appendChild(title);
        item.appendChild(content);
        item.appendChild(date);
        recentDiaries.appendChild(item);
    });
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}.${month}.${day}`;
}
