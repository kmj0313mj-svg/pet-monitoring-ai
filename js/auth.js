const auth = {
    isLoggedIn() {
        return localStorage.getItem('isLoggedIn') === 'true';
    },
    
    login(username, password) {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        
        if ((username === 'admin' && password === '1234') || 
            (users[username] && users[username].password === password)) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);
            localStorage.setItem('currentUser', username);
            return true;
        }
        return false;
    },
    
    logout() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    },
    
    getCurrentUser() {
        return localStorage.getItem('username') || localStorage.getItem('currentUser') || null;
    },
    
    signup(username, password, email) {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        
        if (users[username]) {
            return { success: false, message: '이미 존재하는 아이디입니다.' };
        }
        
        users[username] = {
            password: password,
            email: email,
            joinDate: new Date().toISOString()
        };
        localStorage.setItem('users', JSON.stringify(users));
        
        return { success: true };
    },
    
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'index.html';
        }
    }
};

if (document.body.classList.contains('dashboard') || 
    window.location.pathname.includes('settings.html') || 
    window.location.pathname.includes('gallery.html')) {
    auth.requireAuth();
}
