# 🔧 Dokumentasi Teknis - FrontEnd Masterclass

## Arsitektur Aplikasi

### Diagram Alur
```
┌─────────────────────────────────────────────────────────────┐
│                    index.html (Entry Point)                  │
└────────────────┬────────────────────────────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
    ┌───▼────┐      ┌────▼────┐
    │CSS     │      │ Data    │
    │style   │      │(JSON)   │
    └────────┘      └────┬────┘
                         │
              ┌──────────┼──────────┐
              │          │          │
         ┌────▼──┐  ┌───▼──┐  ┌───▼────┐
         │curr  │  │ach   │  │ other  │
         │iculum│  │ieve  │  │ data   │
         └───────┘  └──────┘  └────────┘
        
┌───────────────────────────────────────────────────────────────┐
│                      JavaScript Modules                       │
├───────────────────────────────────────────────────────────────┤
│ ┌─────────┐ ┌──────────┐ ┌────────┐ ┌──────────┐ ┌─────────┐│
│ │ Storage │ │ UI       │ │App     │ │Playground│ │Exercise ││
│ │(Local   │ │(Render)  │ │(Logic) │ │(Editor)  │ │(Validate)││
│ │Storage) │ │          │ │        │ │          │ │         ││
│ └─────────┘ └──────────┘ └────────┘ └──────────┘ └─────────┘│
└───────────────────────────────────────────────────────────────┘
```

### State Flow
```
User Interaction
    │
    ▼
App.js (Main Logic)
    │
    ├─→ Storage.js (Persisi Data)
    │      │
    │      └─→ Local Storage (Browser)
    │
    ├─→ UI.js (Render)
    │      │
    │      └─→ DOM Update
    │
    ├─→ Playground.js (Code Editor)
    │      │
    │      └─→ Preview Iframe
    │
    └─→ Exercises.js (Validation)
           │
           └─→ Feedback to User
```

---

## Module Breakdown

### 1. **index.html** (Entry Point)
**Tanggung Jawab**: Struktur HTML dan linking resources

**Komponen Utama**:
- Sidebar navigation (#sidebar)
- Main content area (#main-content)
- Header dengan progress bar
- Playground modal (#playground-modal)
- Exercise modal (#exercise-modal)
- Toast container (#toast-container)

**CSS Link**: `css/style.css`
**JS Files**: app.js, storage.js, ui.js, playground.js, exercises.js, data/curriculum.js, data/achievements.js

---

### 2. **css/style.css** (Styling & Layout)
**Tanggung Jawab**: Semua styling, theme, responsive design

**CSS Variables** (Dark Mode):
```css
--bg-color: #0f172a
--sidebar-color: #1e293b
--text-color: #f8fafc
--accent-color: #6366f1
--success-color: #22c55e
```

**Light Mode**: Diaktifkan dengan class `.light-theme`

**Layout Framework**:
- Flexbox untuk navbar & cards
- CSS Grid untuk dashboard stats
- Responsive breakpoints: 768px (tablet), 1024px (desktop)

**Key Styles**:
- `.btn-primary` - Primary button
- `.card` - Content card dengan border & shadow
- `.nav-item` - Navigation items
- `.playground-modal` - Code editor modal

---

### 3. **js/app.js** (Application Logic)
**Tanggung Jawab**: Orkestrasi utama, koordinasi antar module

**Methods Utama**:
```javascript
App.init()                    // Initialize app
App.loadModule(levelId, moduleId)  // Load module content
App.completeModule(moduleId, levelId)  // Mark as complete
App.toggleTheme()            // Switch dark/light
App.goToDashboard()          // Navigate to dashboard
App.getNextModule()          // Get next module
```

**Global State**:
```javascript
currentLevelId: null
currentModuleId: null
startTime: Date.now()
```

**Event Bindings**:
- Theme toggle button
- Sidebar toggle (mobile)
- Keyboard shortcuts (Ctrl+K, Ctrl+Shift+D)

---

### 4. **js/storage.js** (Data Persistence)
**Tanggung Jawab**: Local Storage management

**Data Structure**:
```javascript
{
  completedModules: [],      // Module IDs
  completedLevels: [],       // Level IDs
  moduleProgress: {},        // 0-100%
  exerciseAttempts: {},      // Count per exercise
  exerciseCorrect: {},       // Boolean per exercise
  achievements: [],          // Achievement IDs
  totalXP: 0,
  totalStudyTime: 0,
  startDate: "ISO string",
  lastAccess: "ISO string"
}
```

**Methods Utama**:
```javascript
Storage.getProgress()              // Retrieve progress
Storage.setProgress(data)          // Save progress
Storage.completeModule(id, levelId) // Mark module done
Storage.calculateProgress()        // Get percentage
Storage.getLevelProgress(levelId)  // Get level %
Storage.getStatistics()           // Aggregate stats
Storage.checkAchievements(progress) // Unlock badges
Storage.exportData()              // Download JSON
Storage.importData(file)          // Upload JSON
```

**Local Storage Keys**:
```javascript
'fe_masterclass_progress'  // Main progress data
'fe_masterclass_theme'     // Theme preference
'fe_masterclass_settings'  // Future settings
```

---

### 5. **js/ui.js** (UI Rendering)
**Tanggung Jawab**: DOM manipulation dan rendering

**Methods Utama**:
```javascript
UI.renderSidebar()              // Generate nav
UI.renderModule(level, module)  // Render content
UI.renderDashboard()            // Dashboard view
UI.updateProgressBar()          // Update progress
UI.updateAchievementsBadge()    // Show badges
UI.showToast(msg, type)         // Notification
```

**Toast Types**:
- `success` (hijau, ✅)
- `error` (merah, ❌)
- `warning` (kuning, ⚠️)
- `info` (biru, ℹ️)

**Rendering Flow**:
1. Clear current content
2. Generate HTML
3. Insert into DOM
4. Bind new event listeners

---

### 6. **js/playground.js** (Code Editor)
**Tanggung Jawab**: Interactive code editor dengan live preview

**Methods Utama**:
```javascript
Playground.init()              // Initialize
Playground.open(html, css, js) // Open with code
Playground.run()               // Execute code
Playground.reset()             // Reset to original
Playground.close()             // Close modal
Playground.buildDocument()     // Create HTML doc
Playground.exportCode()        // Download file
```

**Preview Mechanism**:
- Menggunakan iframe sandbox
- HTML document building di memory
- CSS injected dalam `<style>` tag
- JS wrapped dalam `<script>` tag
- Error handling untuk JS errors

**Auto-run Feature**:
```javascript
// Debounce 1 second
clearTimeout(autoRunTimeout)
autoRunTimeout = setTimeout(() => Playground.run(), 1000)
```

---

### 7. **js/exercises.js** (Exercise System)
**Tanggung Jawab**: Latihan & validasi otomatis

**Methods Utama**:
```javascript
Exercises.init()                  // Initialize
Exercises.open(exercise, levelId, moduleId)  // Open exercise
Exercises.submit()                // Submit answer
Exercises.validateAnswer(answer, exercise)  // Validate
Exercises.showHint()              // Show hint
Exercises.close()                 // Close modal
```

**Validation Methods**:
```javascript
// Regex pattern matching
if (exercise.expectedPattern instanceof RegExp) {
    return exercise.expectedPattern.test(answer)
}

// Exact string match fallback
return normalized === exercise.expectedPattern
```

**Exercise Structure**:
```javascript
{
    id: "ex1-01",
    difficulty: "mudah",        // mudah/sedang/sulit
    question: "Soal...",
    expectedPattern: /pattern/i,
    hint: "Petunjuk..."
}
```

---

### 8. **js/data/curriculum.js** (Course Data)
**Tanggung Jawab**: Semua materi pembelajaran

**Data Structure**:
```javascript
[
  {
    id: "level-1",
    title: "LEVEL 1 - HTML FUNDAMENTAL",
    levelNumber: 1,
    description: "...",
    modules: [
      {
        id: "html-01-intro",
        title: "1. Pengenalan Website",
        duration: "15 menit",
        content: "<h2>...</h2><p>...</p>",
        example: "<html>...</html>",
        codeExplanation: "Penjelasan baris demi baris",
        commonMistakes: "Kesalahan umum",
        bestPractices: "Best practice",
        exercises: [...]
      }
    ]
  }
]
```

**Content Format**:
- HTML string untuk rendering
- Code examples dalam backticks
- Exercise dengan regex validation

---

### 9. **js/data/achievements.js** (Badge System)
**Tanggung Jawab**: Achievement definitions & unlocking logic

**Achievement Structure**:
```javascript
{
    id: "html-beginner",
    title: "HTML Beginner",
    description: "...",
    icon: "🌱",
    unlockRequirement: {
        type: "levelComplete",
        level: "level-1"
    },
    reward: "10 XP"
}
```

**Unlock Types**:
- `levelComplete` - When level is finished
- `allComplete` - All 7 levels done
- `speedChallenge` - 3 levels in 1 day
- `allExercisesComplete` - All exercises perfect

**Helper Method**:
```javascript
AchievementHelper.checkUnlock(achievement, progress)
AchievementHelper.getUnlockedAchievements(progress)
```

---

## Data Flow Examples

### Scenario 1: User Selesaikan Module
```
User click "Tandai Selesai"
    ↓
App.completeModule(moduleId, levelId)
    ↓
Storage.completeModule(moduleId, levelId)
    ├→ Add moduleId to completedModules[]
    ├→ Check if level complete
    ├→ If level complete: 
    │  ├→ Add levelId to completedLevels[]
    │  └→ checkAchievements(progress)
    │     └→ Unlock matching achievements
    └→ localStorage.setItem(data)
    ↓
Storage.setProgress(progress)
    ↓
App.init() calls:
    ├→ UI.updateProgressBar()
    ├→ UI.updateAchievementsBadge()
    ├→ UI.renderSidebar()
    └→ UI.showToast("✅ Module complete")
```

### Scenario 2: User Submit Exercise
```
User click "Submit"
    ↓
Exercises.submit()
    ├→ Get answer value
    ├→ Exercises.validateAnswer()
    │  └→ Check against expectedPattern (regex)
    ├→ If correct:
    │  ├→ Storage.recordExerciseAttempt(id, true)
    │  ├→ Show success feedback
    │  └→ Show next options
    └→ If wrong:
       ├→ Storage.recordExerciseAttempt(id, false)
       └→ Show error feedback
```

### Scenario 3: User Toggle Theme
```
User press Ctrl+K
    ↓
App.toggleTheme()
    ├→ If dark: Switch to light
    │  ├→ body.classList.remove('dark-theme')
    │  ├→ body.classList.add('light-theme')
    │  └→ Update icon to sun
    └→ If light: Switch to dark
       ├→ body.classList.remove('light-theme')
       ├→ body.classList.add('dark-theme')
       └→ Update icon to moon
    ↓
Storage.setTheme(theme)
    ├→ localStorage.setItem(key, value)
    └→ Persisted for next session
```

---

## Local Storage Schema

```javascript
// Key: 'fe_masterclass_progress'
// Value (JSON):
{
  "completedModules": [
    "html-01-intro",
    "html-02-structure",
    "css-01-intro"
  ],
  "completedLevels": [
    "level-1"
  ],
  "moduleProgress": {
    "html-01-intro": 100,
    "html-02-structure": 100
  },
  "exerciseAttempts": {
    "ex1-01": 3,
    "ex1-02": 2
  },
  "exerciseCorrect": {
    "ex1-01": true,
    "ex1-02": true
  },
  "achievements": [
    "html-beginner",
    "quick-learner"
  ],
  "startDate": "2025-01-15T10:30:00.000Z",
  "lastAccess": "2025-01-20T14:45:30.000Z",
  "totalXP": 185,
  "totalStudyTime": 320
}

// Key: 'fe_masterclass_theme'
// Value: 'dark-theme' | 'light-theme'
```

---

## CSS Architecture

### Responsive Breakpoints
```css
/* Mobile-first */
body { /* Base styles */ }

/* Tablet: 768px+ */
@media (min-width: 768px) { /* Tablet styles */ }

/* Desktop: 1024px+ */
@media (min-width: 1024px) { /* Desktop styles */ }

/* Mobile landscape */
@media (orientation: landscape) { /* ... */ }
```

### Theme System
```css
/* Dark Mode (Default) */
:root {
    --bg-color: #0f172a;
    --accent-color: #6366f1;
    /* ... */
}

/* Light Mode */
.light-theme {
    --bg-color: #f8fafc;
    --accent-color: #4f46e5;
    /* ... */
}
```

### Component Classes
```
.btn-primary       - Main button
.btn-secondary     - Secondary button
.btn-icon          - Icon button
.card              - Content card
.nav-item          - Navigation item
.nav-item.active   - Active nav item
.badge-completed   - Completed badge
.toast             - Toast notification
```

---

## Performance Optimization

### 1. Debounced Auto-run
```javascript
// Playground: Don't run on every keystroke
autoRunTimeout = setTimeout(() => Playground.run(), 1000)
```

### 2. Local Storage Caching
```javascript
// Cache progress in memory
const progress = Storage.getProgress()
// Process...
Storage.setProgress(progress)  // One write
```

### 3. Event Delegation
```javascript
// Single listener on parent instead of each item
curriculum-nav.addEventListener('click', handler)
```

### 4. Lazy Content Rendering
```javascript
// Only render visible module
UI.renderModule() // When needed
```

---

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Local Storage | ✅ | ✅ | ✅ | ✅ |
| CSS Grid | ✅ | ✅ | ✅ | ✅ |
| Flexbox | ✅ | ✅ | ✅ | ✅ |
| Iframe Sandbox | ✅ | ✅ | ✅ | ✅ |
| ES6 | ✅ | ✅ | ✅ (11.1+) | ✅ |

---

## Common Patterns

### Module Loading Pattern
```javascript
loadModule(levelId, moduleId) {
    1. Find level & module in curriculum
    2. Update state (currentLevelId, currentModuleId)
    3. UI.renderSidebar()  // Update nav
    4. UI.renderModule()   // Render content
    5. window.scrollTo({top: 0}) // Scroll top
}
```

### Achievement Unlocking Pattern
```javascript
checkAchievements(progress) {
    achievementsList.forEach(ach => {
        isUnlocked = progress.achievements.includes(ach.id)
        shouldUnlock = AchievementHelper.checkUnlock(ach, progress)
        
        if (shouldUnlock && !isUnlocked) {
            progress.achievements.push(ach.id)
            showNotification()
        }
    })
}
```

---

## Debugging Tips

### Console Commands
```javascript
// Check current progress
console.log(Storage.getProgress())

// Get statistics
console.log(Storage.getStatistics())

// Calculate percentage
console.log(Storage.calculateProgress())

// Check current module
console.log('Current:', App.currentModuleId)

// Get all achievements
console.log(AchievementHelper.getUnlockedAchievements(
    Storage.getProgress()
))

// Export progress
Storage.exportData()

// Clear all data
Storage.clearAllData()
```

### Check Local Storage
```javascript
// List all LS items
Object.keys(localStorage)

// Get specific key
localStorage.getItem('fe_masterclass_progress')

// Parse as JSON
JSON.parse(localStorage.getItem('fe_masterclass_progress'))
```

---

## Future Enhancement

### Planned Features
- [ ] Mobile app (React Native)
- [ ] Backend integration (Save to server)
- [ ] Multiplayer leaderboard
- [ ] Video tutorials
- [ ] Certificate generation
- [ ] Code syntax highlighting
- [ ] Dark mode for Playground preview
- [ ] Collaborative learning
- [ ] Quiz/tests per module
- [ ] Analytics dashboard

### Extensibility
- Modular architecture allows easy additions
- New modules can be added to curriculum.js
- New achievements can be added to achievements.js
- Styling can be customized in style.css

---

## Error Handling

### Try-Catch Blocks
```javascript
// Storage operations
try {
    const data = localStorage.getItem(key)
    return JSON.parse(data)
} catch (error) {
    console.error('Error reading from storage:', error)
    return defaultValue
}

// Playground code execution
try {
    // Build & execute document
} catch (error) {
    showError(error.message)
}
```

### User Feedback
- Toast notifications for all actions
- Modal dialogs for confirmations
- Clear error messages
- Hints for exercise failures

---

## Version History

**v1.0.0 (Current)**
- Complete 5 levels (HTML, CSS, JavaScript)
- Interactive playground
- Exercise system with validation
- Achievement badges
- Dark/Light mode
- Local Storage persistence
- Responsive design
- Full offline support

---

## License & Credits

MIT License - Free for personal & commercial use

Created as educational resource for front-end development learning.

---

*Last Updated: January 2025*
*Dokumentasi untuk FrontEnd Masterclass v1.0.0*
