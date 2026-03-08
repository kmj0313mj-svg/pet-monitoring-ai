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

    loadSettings();

    const petInfoForm = document.getElementById('petInfoForm');
    if (petInfoForm) {
        petInfoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const petName = document.getElementById('petName').value;
            const petType = document.getElementById('petType').value;
            
            localStorage.setItem('petName', petName);
            localStorage.setItem('petType', petType);
            
            alert('반려동물 정보가 저장되었습니다!');
        });
    }

    const notificationForm = document.getElementById('notificationForm');
    if (notificationForm) {
        notificationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailNotification = document.getElementById('emailNotification').checked;
            const notificationEmail = document.getElementById('notificationEmail').value;
            
            localStorage.setItem('emailNotification', emailNotification);
            localStorage.setItem('notificationEmail', notificationEmail);
            
            alert('알림 설정이 저장되었습니다!');
        });
    }

    // API 키는 서버에서 관리하므로 클라이언트 설정 불필요

    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedTheme = option.dataset.theme;
            theme.set(selectedTheme);
            
            themeOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            if (themeToggle) {
                themeToggle.textContent = selectedTheme === theme.DARK ? '🌙' : '☀️';
            }
        });
    });

    const currentTheme = theme.get();
    themeOptions.forEach(option => {
        if (option.dataset.theme === currentTheme) {
            option.classList.add('active');
        }
    });

    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const errorEl = document.getElementById('passwordError');
            const successEl = document.getElementById('passwordSuccess');
            
            errorEl.style.display = 'none';
            successEl.style.display = 'none';
            
            if (newPassword !== confirmPassword) {
                errorEl.textContent = '새 비밀번호가 일치하지 않습니다.';
                errorEl.style.display = 'block';
                return;
            }
            
            const username = auth.getCurrentUser();
            const users = JSON.parse(localStorage.getItem('users') || '{}');
            
            if (username === 'admin' && currentPassword === '1234') {
                successEl.textContent = '데모 계정은 비밀번호를 변경할 수 없습니다.';
                successEl.style.display = 'block';
                passwordForm.reset();
                return;
            }
            
            if (users[username] && users[username].password === currentPassword) {
                users[username].password = newPassword;
                localStorage.setItem('users', JSON.stringify(users));
                
                successEl.textContent = '비밀번호가 변경되었습니다!';
                successEl.style.display = 'block';
                passwordForm.reset();
            } else {
                errorEl.textContent = '현재 비밀번호가 올바르지 않습니다.';
                errorEl.style.display = 'block';
            }
        });
    }

    const resetDataBtn = document.getElementById('resetDataBtn');
    if (resetDataBtn) {
        resetDataBtn.addEventListener('click', () => {
            if (confirm('정말로 모든 데이터를 초기화하시겠습니까?\n이 작업은 되돌릴 수 없습니다.')) {
                if (confirm('다시 한 번 확인합니다. 모든 사진, 일기, 설정이 삭제됩니다.')) {
                    localStorage.removeItem('captures');
                    localStorage.removeItem('diaries');
                    localStorage.removeItem('petName');
                    localStorage.removeItem('petType');
                    localStorage.removeItem('emailNotification');
                    localStorage.removeItem('notificationEmail');
                    
                    alert('모든 데이터가 초기화되었습니다.');
                    loadSettings();
                }
            }
        });
    }
});

function loadSettings() {
    const petName = localStorage.getItem('petName') || '';
    const petType = localStorage.getItem('petType') || '';
    const emailNotification = localStorage.getItem('emailNotification') === 'true';
    const notificationEmail = localStorage.getItem('notificationEmail') || '';
    
    const petNameInput = document.getElementById('petName');
    const petTypeSelect = document.getElementById('petType');
    const emailNotificationCheck = document.getElementById('emailNotification');
    const notificationEmailInput = document.getElementById('notificationEmail');
    
    if (petNameInput) petNameInput.value = petName;
    if (petTypeSelect) petTypeSelect.value = petType;
    if (emailNotificationCheck) emailNotificationCheck.checked = emailNotification;
    if (notificationEmailInput) notificationEmailInput.value = notificationEmail;
}
