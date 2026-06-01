/**
 * STORAGE MODULE
 * Mengelola penyimpanan data di Local Storage
 * Data yang disimpan: progres, achievements, preferences
 */

const Storage = {
    // Keys untuk Local Storage
    KEYS: {
        PROGRESS: 'fe_masterclass_progress',
        THEME: 'fe_masterclass_theme',
        SETTINGS: 'fe_masterclass_settings'
    },

    /**
     * Struktur data progress default
     */
    getDefaultProgress() {
        return {
            completedModules: [],      // Module ID yang sudah selesai
            completedLevels: [],       // Level ID yang sudah selesai
            moduleProgress: {},        // Progress per module (0-100%)
            exerciseAttempts: {},      // Jumlah usaha per exercise
            exerciseCorrect: {},       // Exercise yang benar
            achievements: [],          // Achievement ID yang di-unlock
            startDate: new Date().toISOString(),
            lastAccess: new Date().toISOString(),
            totalXP: 0,               // Total XP earned
            totalStudyTime: 0         // Total waktu belajar (menit)
        };
    },

    /**
     * Ambil data progress dari Local Storage
     */
    getProgress() {
        try {
            const data = localStorage.getItem(this.KEYS.PROGRESS);
            if (data) {
                return JSON.parse(data);
            }
        } catch (error) {
            console.error('Error reading progress:', error);
        }
        return this.getDefaultProgress();
    },

    /**
     * Simpan data progress ke Local Storage
     */
    setProgress(progressData) {
        try {
            progressData.lastAccess = new Date().toISOString();
            localStorage.setItem(
                this.KEYS.PROGRESS,
                JSON.stringify(progressData)
            );
        } catch (error) {
            console.error('Error saving progress:', error);
        }
    },

    /**
     * Mark module sebagai completed
     */
    completeModule(moduleId, levelId) {
        const progress = this.getProgress();

        if (!progress.completedModules.includes(moduleId)) {
            progress.completedModules.push(moduleId);
        }

        progress.moduleProgress[moduleId] = 100;

        // Cek apakah level selesai
        this.checkLevelCompletion(levelId, progress);

        // Beri XP
        progress.totalXP += 10;

        this.setProgress(progress);
        return progress;
    },

    /**
     * Record exercise attempt
     */
    recordExerciseAttempt(exerciseId, isCorrect) {
        const progress = this.getProgress();

        if (!progress.exerciseAttempts[exerciseId]) {
            progress.exerciseAttempts[exerciseId] = 0;
        }
        progress.exerciseAttempts[exerciseId]++;

        if (isCorrect) {
            if (!progress.exerciseCorrect[exerciseId]) {
                progress.exerciseCorrect[exerciseId] = true;
                progress.totalXP += 5; // XP untuk exercise benar
            }
        }

        this.setProgress(progress);
        return progress;
    },

    /**
     * Cek apakah level sudah selesai
     */
    checkLevelCompletion(levelId, progress) {
        const level = curriculum.find(l => l.id === levelId);
        if (!level) return false;

        // Cek apakah semua module dalam level sudah selesai
        const allModulesComplete = level.modules.every(mod =>
            progress.completedModules.includes(mod.id)
        );

        if (allModulesComplete && !progress.completedLevels.includes(levelId)) {
            progress.completedLevels.push(levelId);
            progress.totalXP += 50; // XP untuk selesaikan level

            // Unlock achievement jika diperlukan
            this.checkAchievements(progress);

            return true;
        }

        return false;
    },

    /**
     * Check achievements yang bisa di-unlock
     */
    checkAchievements(progress) {
        achievementsList.forEach(ach => {
            const isUnlocked = progress.achievements.includes(ach.id);
            const shouldUnlock = AchievementHelper.checkUnlock(ach, progress);

            if (shouldUnlock && !isUnlocked) {
                progress.achievements.push(ach.id);
                console.log(`🎉 Achievement Unlocked: ${ach.title}`);
            }
        });
    },

    /**
     * Hitung persentase progress keseluruhan
     */
    calculateProgress() {
        const progress = this.getProgress();
        const totalModules = curriculum.reduce(
            (sum, level) => sum + level.modules.length,
            0
        );

        if (totalModules === 0) return 0;

        return Math.round(
            (progress.completedModules.length / totalModules) * 100
        );
    },

    /**
     * Hitung progress per level
     */
    getLevelProgress(levelId) {
        const progress = this.getProgress();
        const level = curriculum.find(l => l.id === levelId);

        if (!level) return 0;

        const completedInLevel = level.modules.filter(mod =>
            progress.completedModules.includes(mod.id)
        ).length;

        return Math.round((completedInLevel / level.modules.length) * 100);
    },

    /**
     * Get statistik belajar
     */
    getStatistics() {
        const progress = this.getProgress();

        return {
            totalProgress: this.calculateProgress(),
            completedModules: progress.completedModules.length,
            completedLevels: progress.completedLevels.length,
            totalModules: curriculum.reduce(
                (sum, level) => sum + level.modules.length,
                0
            ),
            totalLevels: curriculum.length,
            correctExercises: Object.keys(progress.exerciseCorrect).length,
            achievements: progress.achievements.length,
            totalXP: progress.totalXP,
            startDate: new Date(progress.startDate),
            lastAccess: new Date(progress.lastAccess)
        };
    },

    /**
     * Get theme preference
     */
    getTheme() {
        try {
            const theme = localStorage.getItem(this.KEYS.THEME);
            return theme || 'dark-theme';
        } catch {
            return 'dark-theme';
        }
    },

    /**
     * Set theme preference
     */
    setTheme(theme) {
        try {
            localStorage.setItem(this.KEYS.THEME, theme);
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    },

    /**
     * Clear semua data (untuk reset)
     */
    clearAllData() {
        try {
            localStorage.removeItem(this.KEYS.PROGRESS);
            localStorage.removeItem(this.KEYS.SETTINGS);
            console.log('All data cleared');
        } catch (error) {
            console.error('Error clearing data:', error);
        }
    },

    /**
     * Export data untuk backup
     */
    exportData() {
        const progress = this.getProgress();
        const dataStr = JSON.stringify(progress, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `fe-masterclass-progress-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    },

    /**
     * Import data dari file backup
     */
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    this.setProgress(data);
                    resolve(data);
                } catch (error) {
                    reject(new Error('Invalid backup file'));
                }
            };

            reader.onerror = () => {
                reject(new Error('Error reading file'));
            };

            reader.readAsText(file);
        });
    }
};
