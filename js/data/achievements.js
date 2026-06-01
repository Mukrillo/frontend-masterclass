/**
 * ACHIEVEMENTS DATA
 * Sistem badge dan pencapaian untuk memotivasi user
 */

const achievementsList = [
    {
        id: "html-beginner",
        title: "HTML Beginner",
        description: "Selesaikan semua modul HTML Fundamental",
        icon: "🌱",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-1"
        },
        reward: "10 XP"
    },
    {
        id: "css-explorer",
        title: "CSS Explorer",
        description: "Selesaikan semua modul CSS Fundamental",
        icon: "🎨",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-2"
        },
        reward: "15 XP"
    },
    {
        id: "html-master",
        title: "HTML Master",
        description: "Selesaikan HTML Advanced",
        icon: "🏆",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-3"
        },
        reward: "20 XP"
    },
    {
        id: "css-master",
        title: "CSS Master",
        description: "Selesaikan CSS Advanced (Flexbox, Grid, Animation)",
        icon: "✨",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-4"
        },
        reward: "20 XP"
    },
    {
        id: "javascript-rookie",
        title: "JavaScript Rookie",
        description: "Selesaikan JavaScript Fundamental",
        icon: "⚡",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-5"
        },
        reward: "25 XP"
    },
    {
        id: "dom-builder",
        title: "DOM Builder",
        description: "Selesaikan modul DOM Manipulation",
        icon: "🔨",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-6"
        },
        reward: "30 XP"
    },
    {
        id: "es6-explorer",
        title: "ES6 Explorer",
        description: "Selesaikan JavaScript ES6",
        icon: "🚀",
        unlockRequirement: {
            type: "levelComplete",
            level: "level-7"
        },
        reward: "35 XP"
    },
    {
        id: "frontend-apprentice",
        title: "FrontEnd Apprentice",
        description: "Selesaikan 7 level dan menjadi front-end apprentice",
        icon: "👨‍💻",
        unlockRequirement: {
            type: "allComplete"
        },
        reward: "100 XP + Certificate"
    },
    {
        id: "quick-learner",
        title: "Quick Learner",
        description: "Selesaikan 3 level dalam 1 hari",
        icon: "⚡",
        unlockRequirement: {
            type: "speedChallenge",
            levelsInOneDay: 3
        },
        reward: "15 XP"
    },
    {
        id: "exercise-master",
        title: "Exercise Master",
        description: "Selesaikan semua exercise dengan sempurna",
        icon: "🎯",
        unlockRequirement: {
            type: "allExercisesComplete"
        },
        reward: "50 XP"
    }
];

/**
 * Helper untuk cek achievement
 */
const AchievementHelper = {
    /**
     * Check apakah achievement tertentu sudah di-unlock
     */
    checkUnlock(achievement, userProgress) {
        const req = achievement.unlockRequirement;

        switch (req.type) {
            case "levelComplete":
                return userProgress.completedLevels && 
                       userProgress.completedLevels.includes(req.level);

            case "allComplete":
                const totalLevels = curriculum.length;
                return userProgress.completedLevels && 
                       userProgress.completedLevels.length === totalLevels;

            case "speedChallenge":
                // Implementasi untuk speed challenge bisa ditambahkan di app.js
                return false;

            case "allExercisesComplete":
                // Implementasi untuk exercise master bisa ditambahkan di app.js
                return false;

            default:
                return false;
        }
    },

    /**
     * Get semua achievement yang sudah di-unlock
     */
    getUnlockedAchievements(userProgress) {
        return achievementsList.filter(ach => 
            this.checkUnlock(ach, userProgress)
        );
    },

    /**
     * Get achievement yang belum di-unlock
     */
    getLockedAchievements(userProgress) {
        return achievementsList.filter(ach => 
            !this.checkUnlock(ach, userProgress)
        );
    }
};
