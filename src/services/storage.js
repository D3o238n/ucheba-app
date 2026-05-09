const USERS_KEY = 'cw_users';
const CURRENT_USER_KEY = 'cw_current_user';
const MODULES_KEY = 'cw_modules';

export const StorageService = {
    // Авторизация и регистрация
    register: (username, password) => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        if (users.find(u => u.username === username)) return false;
        users.push({ username, password });
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        return true;
    },
    login: (username, password) => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            return true;
        }
        return false;
    },
    logout: () => localStorage.removeItem(CURRENT_USER_KEY),
    getCurrentUser: () => JSON.parse(localStorage.getItem(CURRENT_USER_KEY)),

    // Учебные модули
    getModules: () => {
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser) return [];
        const allModules = JSON.parse(localStorage.getItem(MODULES_KEY) || '{}');
        return allModules[currentUser.username] || [];
    },

    deleteModule: (id) => {
        const currentUser = StorageService.getCurrentUser();
        const allModules = JSON.parse(localStorage.getItem(MODULES_KEY) || '{}');
        let userModules = allModules[currentUser.username] || [];
        
        userModules = userModules.filter(m => m.id !== id);
        allModules[currentUser.username] = userModules;
        localStorage.setItem(MODULES_KEY, JSON.stringify(allModules));
    },

    updateModule: (id, updatedData) => {
        const currentUser = StorageService.getCurrentUser();
        const allModules = JSON.parse(localStorage.getItem(MODULES_KEY) || '{}');
        let userModules = allModules[currentUser.username] || [];
        
        const index = userModules.findIndex(m => m.id === id);
        if (index !== -1) {
            userModules[index] = { ...userModules[index], ...updatedData };
            allModules[currentUser.username] = userModules;
            localStorage.setItem(MODULES_KEY, JSON.stringify(allModules));
        }
    },
    updateStatus: (id, status) => {
        const currentUser = StorageService.getCurrentUser();
        const allModules = JSON.parse(localStorage.getItem(MODULES_KEY) || '{}');
        let userModules = allModules[currentUser.username] || [];
        
        const index = userModules.findIndex(m => m.id === id);
        if (index !== -1) {
            userModules[index].status = status; // 'learned' или 'repeat'
            allModules[currentUser.username] = userModules;
            localStorage.setItem(MODULES_KEY, JSON.stringify(allModules));
        }
    },
    
    saveModule: (moduleData) => {
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser) return;
        const allModules = JSON.parse(localStorage.getItem(MODULES_KEY) || '{}');
        const userModules = allModules[currentUser.username] || [];
        
        moduleData.id = Date.now().toString(); // генерация ID
        userModules.push(moduleData);
        allModules[currentUser.username] = userModules;
        
        localStorage.setItem(MODULES_KEY, JSON.stringify(allModules));
    }
    
};