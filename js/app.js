/**
 * MAIN APPLICATION FILE
 * Logika utama dan koordinasi aplikasi
 */

const App = {
    // State
    currentLevelId: null,
    currentModuleId: null,
    startTime: Date.now(),

    /**
     * Initialize aplikasi
     */
    init() {
        console.log('🚀 Initializing FrontEnd Masterclass...');

        // Load theme
        this.loadTheme();

        // Initialize modules
        Playground.init();
        Exercises.init();

        // Render UI
        UI.renderSidebar();
        UI.updateProgressBar();
        UI.updateAchievementsBadge();

        // Bind events
        this.bindEvents();

        // Load dashboard sebagai default
        UI.renderDashboard();

        // Show welcome message
        this.showWelcomeMessage();

        console.log('✅ App initialized successfully');
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Theme toggle
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Sidebar toggle
        document.getElementById('toggle-sidebar').addEventListener('click', () => {
            UI.toggleSidebar();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K = Toggle theme
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.toggleTheme();
            }

            // Ctrl/Cmd + Shift + D = Dashboard
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'd') {
                e.preventDefault();
                this.goToDashboard();
            }
        });
    },

    /**
     * Load module
     */
    loadModule(levelId, moduleId) {
        const level = curriculum.find(l => l.id === levelId);
        const module = level.modules.find(m => m.id === moduleId);

        if (!module) {
            UI.showToast('Module tidak ditemukan', 'error');
            return;
        }

        this.currentLevelId = levelId;
        this.currentModuleId = moduleId;

        // Update sidebar
        UI.renderSidebar();

        // Render module content
        UI.renderModule(level, module);

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    /**
     * Complete module
     */
    completeModule(moduleId, levelId) {
        const result = confirm('Tandai modul ini sebagai selesai?');
        if (!result) return;

        Storage.completeModule(moduleId, levelId);
        UI.updateProgressBar();
        UI.updateAchievementsBadge();
        UI.renderSidebar();

        // Show congratulation
        UI.showToast('🎉 Modul selesai! Lanjut ke modul berikutnya', 'success');

        // Check for level completion
        const progress = Storage.getProgress();
        if (progress.completedLevels.includes(levelId)) {
            UI.showToast(`🏆 Level Selesai! Anda mendapat 50 XP`, 'success', 5000);
        }

        // Reload module content
        const level = curriculum.find(l => l.id === levelId);
        const module = level.modules.find(m => m.id === moduleId);
        UI.renderModule(level, module);
    },

    /**
     * Go to dashboard
     */
    goToDashboard() {
        this.currentLevelId = null;
        this.currentModuleId = null;
        UI.renderSidebar();
        UI.renderDashboard();
    },

    /**
     * Toggle dark/light theme
     */
    toggleTheme() {
        const body = document.body;
        const icon = document.getElementById('theme-toggle').querySelector('i');

        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            Storage.setTheme('light-theme');
            icon.className = 'fas fa-sun';
            UI.showToast('Beralih ke Light Mode', 'info');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            Storage.setTheme('dark-theme');
            icon.className = 'fas fa-moon';
            UI.showToast('Beralih ke Dark Mode', 'info');
        }
    },

    /**
     * Load theme preference
     */
    loadTheme() {
        const theme = Storage.getTheme();
        document.body.className = theme;

        const icon = document.getElementById('theme-toggle').querySelector('i');
        if (theme === 'light-theme') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    },

    /**
     * Show welcome message
     */
    showWelcomeMessage() {
        const stats = Storage.getStatistics();
        const isNewUser = stats.completedModules === 0;

        if (isNewUser) {
            UI.showToast('👋 Selamat datang di FrontEnd Masterclass! Mulai belajar dari Level 1.', 'info', 5000);
        } else {
            const lastAccess = new Date(stats.lastAccess);
            const today = new Date();
            const isNewSession = lastAccess.toDateString() !== today.toDateString();

            if (isNewSession) {
                UI.showToast(`✨ Selamat datang kembali! Progress Anda: ${stats.totalProgress}%`, 'info', 4000);
            }
        }
    },

    /**
     * Get module dari ID
     */
    getModuleById(moduleId) {
        for (let level of curriculum) {
            const module = level.modules.find(m => m.id === moduleId);
            if (module) return { level, module };
        }
        return null;
    },

    /**
     * Search modules
     */
    searchModules(query) {
        const results = [];
        query = query.toLowerCase();

        curriculum.forEach(level => {
            level.modules.forEach(module => {
                if (module.title.toLowerCase().includes(query) ||
                    module.id.toLowerCase().includes(query)) {
                    results.push({ level, module });
                }
            });
        });

        return results;
    },

    /**
     * Export progress
     */
    exportProgress() {
        Storage.exportData();
        UI.showToast('📥 Data progress berhasil di-export', 'success');
    },

    /**
     * Reset progress (dengan konfirmasi)
     */
    resetProgress() {
        const confirm_reset = confirm(
            'Apakah Anda yakin ingin mereset semua progress? Tindakan ini tidak bisa dibatalkan.'
        );

        if (confirm_reset) {
            Storage.clearAllData();
            location.reload();
        }
    },

    /**
     * Get next module
     */
    getNextModule() {
        if (!this.currentLevelId || !this.currentModuleId) return null;

        const level = curriculum.find(l => l.id === this.currentLevelId);
        const currentIndex = level.modules.findIndex(m => m.id === this.currentModuleId);

        // Ada module berikutnya dalam level yang sama
        if (currentIndex + 1 < level.modules.length) {
            return {
                levelId: this.currentLevelId,
                module: level.modules[currentIndex + 1]
            };
        }

        // Level selesai, lanjut ke level berikutnya
        const currentLevelIndex = curriculum.findIndex(l => l.id === this.currentLevelId);
        if (currentLevelIndex + 1 < curriculum.length) {
            const nextLevel = curriculum[currentLevelIndex + 1];
            return {
                levelId: nextLevel.id,
                module: nextLevel.modules[0]
            };
        }

        return null;
    },

    /**
     * Get learning statistics
     */
    getStatistics() {
        return Storage.getStatistics();
    },

    /**
     * Calculate study time
     */
    calculateStudyTime() {
        const elapsed = Math.floor((Date.now() - this.startTime) / 1000); // in seconds
        const minutes = Math.floor(elapsed / 60);
        return minutes;
    }
};

// Global helper functions untuk exercises
function createExerciseHelper(exercise) {
    return exercise;
}

// Initialize saat DOM ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Save progress sebelum user meninggalkan halaman
window.addEventListener('beforeunload', () => {
    const progress = Storage.getProgress();
    progress.totalStudyTime += App.calculateStudyTime();
    Storage.setProgress(progress);
});

// Keyboard shortcut info
console.log(`
%c🎓 FrontEnd Masterclass - Keyboard Shortcuts%c
Ctrl+K / Cmd+K: Toggle Dark/Light Mode
Ctrl+Shift+D / Cmd+Shift+D: Go to Dashboard

Visit: https://github.com untuk info lebih lanjut
`, 'font-size: 16px; font-weight: bold; color: #6366f1;', 'font-size: 12px; color: #999;');
