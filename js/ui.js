/**
 * UI MODULE
 * Menangani rendering UI dan interaksi dengan DOM
 */

const UI = {
    /**
     * Show toast notification
     */
    showToast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icon = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icon[type] || icon.info}</span>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Auto remove
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },

    /**
     * Render sidebar navigation
     */
    renderSidebar() {
        const nav = document.getElementById('curriculum-nav');
        nav.innerHTML = '';

        const progress = Storage.getProgress();

        curriculum.forEach(level => {
            const levelDiv = document.createElement('div');
            levelDiv.className = 'nav-level';

            const levelTitle = document.createElement('div');
            levelTitle.className = 'nav-level-title';
            levelTitle.textContent = level.title;
            levelDiv.appendChild(levelTitle);

            level.modules.forEach(module => {
                const item = document.createElement('div');
                item.className = 'nav-item';

                const isDone = progress.completedModules.includes(module.id);
                const isActive = App.currentModuleId === module.id;

                if (isDone) item.classList.add('completed');
                if (isActive) item.classList.add('active');

                const moduleName = document.createElement('span');
                moduleName.textContent = module.title;

                const icon = document.createElement('span');
                icon.className = 'nav-item-icon';

                if (isDone) {
                    icon.innerHTML = '<i class="fas fa-check-circle"></i>';
                    icon.style.color = 'var(--success-color)';
                }

                item.appendChild(moduleName);
                item.appendChild(icon);

                item.addEventListener('click', () => {
                    App.loadModule(level.id, module.id);
                });

                levelDiv.appendChild(item);
            });

            nav.appendChild(levelDiv);
        });
    },

    /**
     * Update progress bar
     */
    updateProgressBar() {
        const percentage = Storage.calculateProgress();
        const progressFill = document.getElementById('progress-bar-fill');
        const progressText = document.getElementById('progress-text');

        progressFill.style.width = percentage + '%';
        progressText.textContent = percentage + '%';
    },

    /**
     * Update achievements badge
     */
    updateAchievementsBadge() {
        const progress = Storage.getProgress();
        const badgePreview = document.getElementById('badge-preview');

        const unlockedAchievements = AchievementHelper.getUnlockedAchievements(progress);

        badgePreview.innerHTML = unlockedAchievements
            .slice(0, 5)
            .map(ach => `<span class="badge-small" title="${ach.title}">${ach.icon}</span>`)
            .join('');

        if (unlockedAchievements.length > 5) {
            badgePreview.innerHTML += `<span class="badge-small" title="More badges">+${unlockedAchievements.length - 5}</span>`;
        }
    },

    /**
     * Render module content
     */
    renderModule(level, module) {
        const display = document.getElementById('content-display');

        // Update title
        document.getElementById('current-title').textContent = module.title;

        // Build content
        let html = `<div class="module-view">`;

        // Content utama
        html += module.content || '';

        // Code example section
        if (module.example) {
            html += `
                <div class="section-title">Contoh Kode</div>
                <div class="card">
                    <pre><code>${this.escapeHTML(module.example)}</code></pre>
                    <button class="btn-primary btn-playground" data-code="${this.escapeHTML(module.example).replace(/"/g, '&quot;')}">
                        <i class="fas fa-play"></i> Coba di Playground
                    </button>
                </div>
            `;
        }

        // Code explanation
        if (module.codeExplanation) {
            html += `
                <div class="section-title">Penjelasan Baris per Baris</div>
                <div class="card">
                    ${module.codeExplanation}
                </div>
            `;
        }

        // Common mistakes
        if (module.commonMistakes) {
            html += `
                <div class="section-title">⚠️ Kesalahan Umum</div>
                <div class="card">
                    <ul>
                        ${module.commonMistakes.split('<br>').map(m => `<li>${m}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Best practices
        if (module.bestPractices) {
            html += `
                <div class="section-title">✅ Best Practice</div>
                <div class="card">
                    <ul>
                        ${module.bestPractices.split('<br>').map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Exercises
        if (module.exercises && module.exercises.length > 0) {
            html += `
                <div class="section-title">Latihan</div>
                <div class="card">
                    <p style="margin-bottom: 15px;">Selesaikan latihan di bawah untuk menguasai materi:</p>
            `;

            module.exercises.forEach((exercise, index) => {
                const isCompleted = Storage.getProgress().exerciseCorrect[exercise.id];
                html += `
                    <div style="margin-bottom: 10px; padding: 10px; border-left: 3px solid ${isCompleted ? 'var(--success-color)' : 'var(--border-color)'}; background: ${isCompleted ? 'rgba(34, 197, 94, 0.1)' : 'transparent'};">
                        <p><strong>Latihan ${index + 1}:</strong> ${exercise.question}</p>
                        <button class="btn-secondary btn-exercise" data-exercise-id="${exercise.id}" data-level-id="${level.id}" data-module-id="${module.id}">
                            ${isCompleted ? '✅ Sudah Dikerjakan' : 'Kerjakan Sekarang'}
                        </button>
                    </div>
                `;
            });

            html += `</div>`;
        }

        // Complete module button
        const isCompleted = Storage.getProgress().completedModules.includes(module.id);
        if (!isCompleted) {
            html += `
                <div class="card" style="text-align: center; background: rgba(34, 197, 94, 0.1); border: 2px solid var(--success-color);">
                    <h3>Sudah Paham?</h3>
                    <p style="margin-bottom: 15px;">Klik tombol di bawah untuk menandai modul ini sebagai selesai.</p>
                    <button class="btn-primary" onclick="App.completeModule('${module.id}', '${level.id}')">
                        <i class="fas fa-check"></i> Tandai sebagai Selesai
                    </button>
                </div>
            `;
        }

        html += `</div>`;
        display.innerHTML = html;

        // Attach event listeners setelah rendering
        this.attachExerciseListeners(module);
    },

    /**
     * Attach event listeners untuk exercise buttons
     */
    attachExerciseListeners(module) {
        // Handle exercise buttons
        const exerciseButtons = document.querySelectorAll('.btn-exercise');
        exerciseButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exerciseId = e.target.getAttribute('data-exercise-id');
                const levelId = e.target.getAttribute('data-level-id');
                const moduleId = e.target.getAttribute('data-module-id');
                
                // Cari exercise dari module
                const exercise = module.exercises.find(ex => ex.id === exerciseId);
                if (exercise) {
                    Exercises.open(exercise, levelId, moduleId);
                }
            });
        });

        // Handle playground buttons
        const playgroundButtons = document.querySelectorAll('.btn-playground');
        playgroundButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const code = e.target.getAttribute('data-code');
                if (code) {
                    Playground.open(code, '', '');
                }
            });
        });
    },

    /**
     * Render dashboard
     */
    renderDashboard() {
        const display = document.getElementById('content-display');
        document.getElementById('current-title').textContent = 'Dashboard';

        const stats = Storage.getStatistics();
        const progress = Storage.getProgress();
        const unlockedAchievements = AchievementHelper.getUnlockedAchievements(progress);

        let html = `
            <div class="dashboard-title">
                <i class="fas fa-chart-line"></i> Dashboard Belajar
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-stat">
                    <div class="stat-icon">📈</div>
                    <div class="stat-value">${stats.totalProgress}%</div>
                    <div class="stat-label">Progress Keseluruhan</div>
                </div>
                <div class="dashboard-stat">
                    <div class="stat-icon">✅</div>
                    <div class="stat-value">${stats.completedModules}</div>
                    <div class="stat-label">Modul Selesai</div>
                </div>
                <div class="dashboard-stat">
                    <div class="stat-icon">🏆</div>
                    <div class="stat-value">${stats.completedLevels}</div>
                    <div class="stat-label">Level Selesai</div>
                </div>
                <div class="dashboard-stat">
                    <div class="stat-icon">⚡</div>
                    <div class="stat-value">${stats.totalXP}</div>
                    <div class="stat-label">Total XP</div>
                </div>
                <div class="dashboard-stat">
                    <div class="stat-icon">🎯</div>
                    <div class="stat-value">${stats.correctExercises}</div>
                    <div class="stat-label">Exercise Benar</div>
                </div>
                <div class="dashboard-stat">
                    <div class="stat-icon">🎖️</div>
                    <div class="stat-value">${stats.achievements}</div>
                    <div class="stat-label">Achievement</div>
                </div>
            </div>

            <div class="section-title">Pencapaian</div>
            <div class="card">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
        `;

        if (unlockedAchievements.length > 0) {
            unlockedAchievements.forEach(ach => {
                html += `
                    <div style="text-align: center; padding: 15px; background: rgba(34, 197, 94, 0.1); border-radius: 8px; border: 1px solid var(--success-color);">
                        <div style="font-size: 2.5rem; margin-bottom: 8px;">${ach.icon}</div>
                        <strong>${ach.title}</strong>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 5px;">${ach.description}</p>
                    </div>
                `;
            });
        } else {
            html += `<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">Belum ada achievement. Mulai belajar dan selesaikan modul untuk unlock!</p>`;
        }

        html += `</div></div>`;

        // Progress per level
        html += `
            <div class="section-title">Progress per Level</div>
            <div class="module-list">
        `;

        curriculum.forEach(level => {
            const levelProgress = Storage.getLevelProgress(level.id);
            const isCompleted = progress.completedLevels.includes(level.id);

            html += `
                <div class="module-item ${isCompleted ? 'completed' : ''}">
                    <div class="module-info">
                        <h3>${level.title}</h3>
                        <p>${level.description}</p>
                    </div>
                    <div class="module-status">
                        ${isCompleted ? '<span class="badge-completed"><i class="fas fa-check"></i> Selesai</span>' : `<span style="color: var(--text-secondary);">${levelProgress}%</span>`}
                    </div>
                </div>
            `;
        });

        html += `</div>`;
        display.innerHTML = html;
    },

    /**
     * Escape HTML special characters
     */
    escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    /**
     * Escape untuk Playground (backticks)
     */
    escapeForPlayground(str) {
        return str.replace(/`/g, '\\`');
    },

    /**
     * Toggle sidebar di mobile
     */
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.style.display = sidebar.style.display === 'none' ? 'block' : 'none';
    }
};
