// ===== CSS Effects Library - Code Syntax Highlighting =====

// Simple CSS syntax highlighter for code snippets
function highlightCode() {
    const codeBlocks = document.querySelectorAll('pre code.language-css');
    
    codeBlocks.forEach(block => {
        const code = block.textContent;
        const highlighted = highlightCSS(code);
        block.innerHTML = highlighted;
    });
}

function highlightCSS(code) {
    // Split by lines and process each line
    const lines = code.split('\n');
    const highlightedLines = lines.map(line => highlightCSSLine(line));
    return highlightedLines.join('\n');
}

function highlightCSSLine(line) {
    // Skip empty lines
    if (!line.trim()) return line;
    
    // Patterns for different CSS parts
    const patterns = [
        // Selectors (class, id, element, etc.)
        { regex: /(\.[a-zA-Z][a-zA-Z0-9_-]*)/g, className: 'token selector' },
        { regex: /(#\w+)/g, className: 'token selector' },
        { regex: /([a-zA-Z][a-zA-Z0-9]*)/g, className: 'token selector' },
        
        // Properties
        { regex: /([a-zA-Z-]+)\s*:/g, className: 'token property' },
        
        // Values
        { regex: /(#([0-9a-fA-F]{3}){1,2}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[0-9.]+\s*\)|hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)|hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*[0-9.]+\s*\))/g, className: 'token value color' },
        { regex: /(\d+px|\d+rem|\d+em|\d+%|\d+vh|\d+vw|\d+pt|\d+ex|\d+ch)/g, className: 'token value unit' },
        { regex: /(url\(\s*[^)]+\s*\))/g, className: 'token value url' },
        
        // Keywords
        { regex: /(animation|@keyframes|from|to|transition|transform|box-shadow|background|border|color|font|text|display|position|flex|grid|justify-content|align-items|margin|padding|width|height|opacity|visibility|z-index|overflow|cursor|pointer-events)/g, className: 'token keyword' },
        
        // Functions
        { regex: /(linear-gradient|radial-gradient|conic-gradient|calc|var|attr|translateX|translateY|translateZ|rotate|rotateX|rotateY|rotateZ|scale|scaleX|scaleY|skew|skewX|skewY|matrix|perspective|translate3d|rotate3d|scale3d)/g, className: 'token function' },
        
        // At-rules
        { regex: /(@[a-zA-Z-]+)/g, className: 'token atrule' },
        
        // Punctuation
        { regex: /([{}]|;|:|,)/g, className: 'token punctuation' },
        
        // Comments
        { regex: (/\/\*[\s\S]*?\*\//g), className: 'token comment' }
    ];
    
    let result = line;
    
    // Apply patterns in order
    patterns.forEach(pattern => {
        result = result.replace(pattern.regex, `<span class="${pattern.className}">$1</span>`);
    });
    
    return result;
}

// Initialize highlighting when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    highlightCode();
    
    // Re-highlight when code snippets are shown
    const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === Node.ELEMENT_NODE && node.querySelector) {
                    const codeBlocks = node.querySelectorAll('pre code.language-css');
                    codeBlocks.forEach(block => {
                        const code = block.textContent;
                        const highlighted = highlightCSS(code);
                        block.innerHTML = highlighted;
                    });
                }
            });
        });
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { highlightCode, highlightCSS, highlightCSSLine };
}
