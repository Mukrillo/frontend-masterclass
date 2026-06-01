/**
 * PLAYGROUND MODULE
 * Interactive code editor dengan live preview
 * Support HTML, CSS, dan JavaScript
 */

const Playground = {
    // Elements
    elements: {
        modal: null,
        htmlCode: null,
        cssCode: null,
        jsCode: null,
        runBtn: null,
        resetBtn: null,
        closeBtn: null,
        previewWindow: null
    },

    // Current code state
    currentCode: {
        html: '',
        css: '',
        js: ''
    },

    /**
     * Initialize playground elements
     */
    init() {
        this.elements = {
            modal: document.getElementById('playground-modal'),
            htmlCode: document.getElementById('html-code'),
            cssCode: document.getElementById('css-code'),
            jsCode: document.getElementById('js-code'),
            runBtn: document.getElementById('run-btn'),
            resetBtn: document.getElementById('reset-playground'),
            closeBtn: document.getElementById('close-playground'),
            previewWindow: document.getElementById('preview-window')
        };

        // Bind events
        this.bindEvents();
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.elements.runBtn.addEventListener('click', () => this.run());
        this.elements.resetBtn.addEventListener('click', () => this.reset());
        this.elements.closeBtn.addEventListener('click', () => this.close());

        // Auto-run dengan delay (debounce) saat user mengetik
        [this.elements.htmlCode, this.elements.cssCode, this.elements.jsCode].forEach(textarea => {
            textarea.addEventListener('input', () => {
                clearTimeout(this.autoRunTimeout);
                this.autoRunTimeout = setTimeout(() => this.run(), 1000);
            });
        });
    },

    /**
     * Open playground dengan kode awal
     */
    open(html = '', css = '', js = '') {
        this.currentCode.html = html;
        this.currentCode.css = css;
        this.currentCode.js = js;

        this.elements.htmlCode.value = html;
        this.elements.cssCode.value = css;
        this.elements.jsCode.value = js;

        this.elements.modal.classList.remove('hidden');

        // Run immediately setelah dibuka
        setTimeout(() => this.run(), 100);
    },

    /**
     * Close playground
     */
    close() {
        this.elements.modal.classList.add('hidden');
    },

    /**
     * Reset code ke nilai awal
     */
    reset() {
        this.elements.htmlCode.value = this.currentCode.html;
        this.elements.cssCode.value = this.currentCode.css;
        this.elements.jsCode.value = this.currentCode.js;
        this.run();
        UI.showToast('Code reset ke nilai awal', 'info');
    },

    /**
     * Run code di preview window
     */
    run() {
        try {
            const html = this.elements.htmlCode.value;
            const css = this.elements.cssCode.value;
            const js = this.elements.jsCode.value;

            // Build complete HTML document
            const fullHTML = this.buildDocument(html, css, js);

            // Write ke iframe
            const iframeDoc = this.elements.previewWindow.contentDocument ||
                              this.elements.previewWindow.contentWindow.document;

            iframeDoc.open();
            iframeDoc.write(fullHTML);
            iframeDoc.close();

            // Update current code
            this.currentCode.html = html;
            this.currentCode.css = css;
            this.currentCode.js = js;

        } catch (error) {
            this.showError(error.message);
        }
    },

    /**
     * Build complete HTML document
     */
    buildDocument(html, css, js) {
        return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Code Preview</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            background: white;
            color: #333;
            padding: 20px;
        }
        ${css}
    </style>
</head>
<body>
    ${html}
    <script>
        try {
            ${js}
        } catch (error) {
            console.error('JavaScript Error:', error);
            document.body.innerHTML += '<p style="color: red; margin-top: 20px;"><strong>Error:</strong> ' + error.message + '</p>';
        }
    </script>
</body>
</html>`;
    },

    /**
     * Show error message
     */
    showError(message) {
        const iframeDoc = this.elements.previewWindow.contentDocument ||
                         this.elements.previewWindow.contentWindow.document;

        iframeDoc.open();
        iframeDoc.write(`
            <html>
            <head>
                <style>
                    body { font-family: Arial; padding: 20px; background: #ffebee; }
                    .error { color: #c62828; font-weight: bold; }
                </style>
            </head>
            <body>
                <p class="error">⚠️ Error:</p>
                <p>${message}</p>
            </body>
            </html>
        `);
        iframeDoc.close();
    },

    /**
     * Insert code snippet di textarea yang aktif
     */
    insertSnippet(code, language = 'html') {
        let textarea;
        switch (language) {
            case 'css':
                textarea = this.elements.cssCode;
                break;
            case 'js':
                textarea = this.elements.jsCode;
                break;
            default:
                textarea = this.elements.htmlCode;
        }

        // Insert at cursor position
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const before = textarea.value.substring(0, start);
        const after = textarea.value.substring(end);

        textarea.value = before + code + after;
        textarea.selectionStart = start + code.length;
        textarea.focus();

        this.run();
    },

    /**
     * Export code sebagai file
     */
    exportCode(filename = 'code.html') {
        const html = this.buildDocument(
            this.elements.htmlCode.value,
            this.elements.cssCode.value,
            this.elements.jsCode.value
        );

        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    },

    /**
     * Get current code
     */
    getCode() {
        return {
            html: this.elements.htmlCode.value,
            css: this.elements.cssCode.value,
            js: this.elements.jsCode.value
        };
    }
};

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter = Run
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (!Playground.elements.modal.classList.contains('hidden')) {
            Playground.run();
        }
    }
});
