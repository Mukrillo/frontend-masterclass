/**
 * EXERCISES MODULE
 * Sistem latihan dengan validasi otomatis
 */

const Exercises = {
    currentExercise: null,
    currentLevelId: null,
    currentModuleId: null,
    modal: null,
    elements: {},

    /**
     * Initialize exercises module
     */
    init() {
        this.modal = document.getElementById('exercise-modal');
        this.elements = {
            task: document.getElementById('exercise-task'),
            answer: document.getElementById('exercise-answer'),
            feedback: document.getElementById('exercise-feedback'),
            submitBtn: document.getElementById('submit-exercise'),
            hintBtn: document.getElementById('hint-exercise'),
            closeBtn: document.getElementById('close-exercise')
        };

        this.bindEvents();
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.elements.submitBtn.addEventListener('click', () => this.submit());
        this.elements.hintBtn.addEventListener('click', () => this.showHint());
        this.elements.closeBtn.addEventListener('click', () => this.close());
    },

    /**
     * Open exercise modal
     */
    open(exercise, levelId, moduleId) {
        this.currentExercise = exercise;
        this.currentLevelId = levelId;
        this.currentModuleId = moduleId;

        // Clear previous content
        this.elements.feedback.textContent = '';
        this.elements.feedback.className = 'exercise-feedback';
        this.elements.answer.value = '';

        // Render task
        this.elements.task.innerHTML = `
            <div style="margin-bottom: 15px;">
                <strong>Tingkat Kesulitan:</strong> 
                <span class="difficulty-badge ${exercise.difficulty}">${exercise.difficulty.toUpperCase()}</span>
            </div>
            <div>
                <strong>Soal:</strong>
                <p>${exercise.question}</p>
            </div>
        `;

        this.modal.classList.remove('hidden');
        this.elements.answer.focus();
    },

    /**
     * Close exercise modal
     */
    close() {
        this.modal.classList.add('hidden');
    },

    /**
     * Submit exercise answer
     */
    submit() {
        const answer = this.elements.answer.value.trim();

        if (!answer) {
            this.showFeedback('Silakan tulis jawaban terlebih dahulu', 'error');
            return;
        }

        // Validate answer
        const isCorrect = this.validateAnswer(answer, this.currentExercise);

        if (isCorrect) {
            this.showFeedback('✅ Jawaban Anda benar! Sempurna!', 'success');

            // Record progress
            Storage.recordExerciseAttempt(this.currentExercise.id, true);

            // Show next button
            setTimeout(() => {
                this.showNextOptions();
            }, 1500);
        } else {
            this.showFeedback('❌ Jawaban belum benar. Coba lagi atau lihat petunjuk', 'error');
            Storage.recordExerciseAttempt(this.currentExercise.id, false);
        }
    },

    /**
     * Validate answer dengan pattern matching
     */
    validateAnswer(answer, exercise) {
        try {
            // Normalize answer
            const normalized = answer.replace(/\s+/g, ' ').trim();

            // Check dengan regex pattern
            if (exercise.expectedPattern instanceof RegExp) {
                return exercise.expectedPattern.test(normalized);
            }

            // Fallback: exact match
            return normalized === exercise.expectedPattern;
        } catch (error) {
            console.error('Validation error:', error);
            return false;
        }
    },

    /**
     * Show feedback message
     */
    showFeedback(message, type) {
        this.elements.feedback.textContent = message;
        this.elements.feedback.className = `exercise-feedback ${type}`;
    },

    /**
     * Show hint
     */
    showHint() {
        if (this.currentExercise.hint) {
            this.showFeedback(`💡 Petunjuk: ${this.currentExercise.hint}`, 'info');
        } else {
            this.showFeedback('Tidak ada petunjuk tersedia', 'info');
        }
    },

    /**
     * Show next options setelah jawaban benar
     */
    showNextOptions() {
        const options = `
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button onclick="Exercises.close()" class="btn-secondary">Lanjut ke Materi</button>
                <button onclick="Exercises.open(Exercises.currentExercise, Exercises.currentLevelId, Exercises.currentModuleId)" class="btn-secondary">Ulang Soal</button>
            </div>
        `;

        this.elements.feedback.innerHTML += options;
    },

    /**
     * Get difficulty badge class
     */
    getDifficultyClass(difficulty) {
        switch (difficulty) {
            case 'mudah':
                return 'badge-easy';
            case 'sedang':
                return 'badge-medium';
            case 'sulit':
                return 'badge-hard';
            default:
                return '';
        }
    }
};

// Difficulty badge styles
const difficultyStyles = `
    <style>
        .difficulty-badge {
            display: inline-block;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        
        .difficulty-badge.mudah {
            background: rgba(34, 197, 94, 0.2);
            color: #22c55e;
        }
        
        .difficulty-badge.sedang {
            background: rgba(234, 179, 8, 0.2);
            color: #eab308;
        }
        
        .difficulty-badge.sulit {
            background: rgba(239, 68, 68, 0.2);
            color: #ef4444;
        }
    </style>
`;
