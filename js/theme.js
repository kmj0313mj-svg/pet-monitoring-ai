const theme = {
    DARK: 'dark',
    LIGHT: 'light',
    
    get() {
        return localStorage.getItem('theme') || this.DARK;
    },
    
    set(themeName) {
        localStorage.setItem('theme', themeName);
        document.documentElement.setAttribute('data-theme', themeName);
    },
    
    toggle() {
        const current = this.get();
        const next = current === this.DARK ? this.LIGHT : this.DARK;
        this.set(next);
        return next;
    },
    
    init() {
        const savedTheme = this.get();
        this.set(savedTheme);
    }
};

theme.init();
