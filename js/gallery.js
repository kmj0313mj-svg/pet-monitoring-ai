document.addEventListener('DOMContentLoaded', () => {
    if (!auth.isLoggedIn()) {
        window.location.href = 'index.html';
        return;
    }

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

    const dateFilter = document.getElementById('dateFilter');
    if (dateFilter) {
        dateFilter.addEventListener('change', () => {
            loadPhotos();
            loadDiaries();
        });
    }

    const addDiaryBtn = document.getElementById('addDiaryBtn');
    const diaryModal = document.getElementById('diaryModal');
    const closeDiaryModal = document.getElementById('closeDiaryModal');
    const cancelDiaryBtn = document.getElementById('cancelDiaryBtn');
    const diaryForm = document.getElementById('diaryForm');

    if (addDiaryBtn && diaryModal) {
        addDiaryBtn.addEventListener('click', () => {
            diaryModal.style.display = 'flex';
        });
    }

    if (closeDiaryModal) {
        closeDiaryModal.addEventListener('click', () => {
            diaryModal.style.display = 'none';
            diaryForm.reset();
        });
    }

    if (cancelDiaryBtn) {
        cancelDiaryBtn.addEventListener('click', () => {
            diaryModal.style.display = 'none';
            diaryForm.reset();
        });
    }

    if (diaryForm) {
        diaryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('diaryTitle').value.trim();
            const content = document.getElementById('diaryContent').value.trim();
            
            if (title && content) {
                storage.saveDiary(title, content);
                diaryModal.style.display = 'none';
                diaryForm.reset();
                loadDiaries();
                alert('일기가 저장되었습니다!');
            }
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === diaryModal) {
            diaryModal.style.display = 'none';
            diaryForm.reset();
        }
    });

    loadPhotos();
    loadDiaries();
});

function loadPhotos() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    const captures = storage.getCaptures();
    const filtered = filterByDate(captures);
    
    if (filtered.length === 0) {
        galleryGrid.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">🖼️</span>
                <p>저장된 사진이 없습니다</p>
                <p class="empty-hint">대시보드에서 화면을 캡처해보세요!</p>
            </div>
        `;
        return;
    }
    
    galleryGrid.innerHTML = '';
    filtered.sort((a, b) => b.id - a.id);
    
    filtered.forEach(capture => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        
        const img = document.createElement('img');
        img.src = capture.imageData;
        img.alt = '캡처 이미지';
        
        const info = document.createElement('div');
        info.className = 'photo-card-info';
        
        const date = document.createElement('div');
        date.className = 'photo-date';
        const captureDate = new Date(capture.timestamp);
        date.textContent = formatDate(captureDate);
        
        info.appendChild(date);
        card.appendChild(img);
        card.appendChild(info);
        
        card.addEventListener('click', () => {
            openImageModal(capture);
        });
        
        galleryGrid.appendChild(card);
    });
}

function loadDiaries() {
    const diaryList = document.getElementById('diaryList');
    if (!diaryList) return;
    
    const diaries = storage.getDiaries();
    const filtered = filterByDate(diaries);
    
    if (filtered.length === 0) {
        diaryList.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">📝</span>
                <p>작성된 일기가 없습니다</p>
                <p class="empty-hint">오늘의 반려동물 이야기를 기록해보세요!</p>
            </div>
        `;
        return;
    }
    
    diaryList.innerHTML = '';
    filtered.sort((a, b) => b.id - a.id);
    
    filtered.forEach(diary => {
        const item = document.createElement('div');
        item.className = 'diary-item';
        
        const title = document.createElement('h3');
        title.textContent = diary.title || '제목 없음';
        
        const content = document.createElement('div');
        content.className = 'diary-content';
        content.textContent = diary.content;
        
        const meta = document.createElement('div');
        meta.className = 'diary-meta';
        const diaryDate = new Date(diary.timestamp);
        
        const dateSpan = document.createElement('span');
        dateSpan.textContent = formatDateTime(diaryDate);
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger';
        deleteBtn.textContent = '삭제';
        deleteBtn.style.padding = '4px 12px';
        deleteBtn.style.fontSize = '0.85rem';
        deleteBtn.addEventListener('click', () => {
            if (confirm('이 일기를 삭제하시겠습니까?')) {
                storage.deleteDiary(diary.id);
                loadDiaries();
            }
        });
        
        meta.appendChild(dateSpan);
        meta.appendChild(deleteBtn);
        
        item.appendChild(title);
        item.appendChild(content);
        item.appendChild(meta);
        diaryList.appendChild(item);
    });
}

function openImageModal(capture) {
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const imageDate = document.getElementById('imageDate');
    const deleteImageBtn = document.getElementById('deleteImageBtn');
    const closeImageModal = document.getElementById('closeImageModal');
    
    if (!imageModal) return;
    
    modalImage.src = capture.imageData;
    const captureDate = new Date(capture.timestamp);
    imageDate.textContent = formatDateTime(captureDate);
    
    deleteImageBtn.onclick = () => {
        if (confirm('이 사진을 삭제하시겠습니까?')) {
            storage.deleteCapture(capture.id);
            imageModal.style.display = 'none';
            loadPhotos();
        }
    };
    
    closeImageModal.onclick = () => {
        imageModal.style.display = 'none';
    };
    
    window.onclick = (e) => {
        if (e.target === imageModal) {
            imageModal.style.display = 'none';
        }
    };
    
    imageModal.style.display = 'flex';
}

function filterByDate(items) {
    const dateFilter = document.getElementById('dateFilter');
    if (!dateFilter) return items;
    
    const filterValue = dateFilter.value;
    if (filterValue === 'all') return items;
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return items.filter(item => {
        const itemDate = new Date(item.timestamp);
        const itemDay = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate());
        
        if (filterValue === 'today') {
            return itemDay.getTime() === today.getTime();
        } else if (filterValue === 'week') {
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            return itemDay >= weekAgo;
        } else if (filterValue === 'month') {
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            return itemDay >= monthAgo;
        }
        
        return true;
    });
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}.${month}.${day}`;
}

function formatDateTime(date) {
    const dateStr = formatDate(date);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${dateStr} ${hours}:${minutes}`;
}
