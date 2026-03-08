const storage = {
    saveCapture(imageData, memo = '') {
        const captures = this.getCaptures();
        const newCapture = {
            id: Date.now(),
            imageData: imageData,
            memo: memo,
            timestamp: new Date().toISOString()
        };
        captures.push(newCapture);
        localStorage.setItem('captures', JSON.stringify(captures));
        return newCapture;
    },
    
    getCaptures() {
        const data = localStorage.getItem('captures');
        return data ? JSON.parse(data) : [];
    },
    
    deleteCapture(id) {
        const captures = this.getCaptures();
        const filtered = captures.filter(c => c.id !== id);
        localStorage.setItem('captures', JSON.stringify(filtered));
    },
    
    updateCaptureMemo(id, memo) {
        const captures = this.getCaptures();
        const capture = captures.find(c => c.id === id);
        if (capture) {
            capture.memo = memo;
            localStorage.setItem('captures', JSON.stringify(captures));
        }
    },
    
    saveDiary(title, content) {
        const diaries = this.getDiaries();
        const newDiary = {
            id: Date.now(),
            title: title,
            content: content,
            timestamp: new Date().toISOString()
        };
        diaries.push(newDiary);
        localStorage.setItem('diaries', JSON.stringify(diaries));
        return newDiary;
    },
    
    getDiaries() {
        const data = localStorage.getItem('diaries');
        return data ? JSON.parse(data) : [];
    },
    
    deleteDiary(id) {
        const diaries = this.getDiaries();
        const filtered = diaries.filter(d => d.id !== id);
        localStorage.setItem('diaries', JSON.stringify(filtered));
    }
};
