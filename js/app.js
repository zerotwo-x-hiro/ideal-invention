// ===== CSS Effects Library - Main Application =====

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const filterChips = document.querySelectorAll('.chip');
const toast = document.getElementById('toast');
const dynamicContent = document.getElementById('dynamic-content');

// State
let currentFilter = 'all';
let currentSearch = '';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initSearch();
    initFilters();
    initCodeActions();
    initScrollAnimations();
    loadDynamicContent();
});

// ===== Theme =====
function initTheme() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Toggle theme
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// ===== Navigation =====
function initNavigation() {
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                updateActiveNavLink(targetId);
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        if (currentSection) {
            updateActiveNavLink(currentSection);
        }
    });
}

function updateActiveNavLink(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

// ===== Search =====
function initSearch() {
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    currentSearch = searchInput.value.toLowerCase().trim();
    filterAndDisplayEffects();
}

// ===== Filters =====
function initFilters() {
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            filterAndDisplayEffects();
        });
    });
}

// ===== Code Actions =====
function initCodeActions() {
    // View Code buttons
    document.querySelectorAll('.btn-code').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const codeSnippet = document.getElementById(targetId);
            
            if (codeSnippet) {
                codeSnippet.classList.toggle('active');
                btn.innerHTML = codeSnippet.classList.contains('active') ?
                    '<i class="fas fa-code"></i> Hide Code' :
                    '<i class="fas fa-code"></i> View Code';
            }
        });
    });

    // Copy buttons
    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', () => {
            const codeId = btn.dataset.code;
            const codeSnippet = document.getElementById(codeId);
            
            if (codeSnippet) {
                const code = codeSnippet.querySelector('code').textContent;
                copyToClipboard(code);
                showToast('Code copied to clipboard!');
            }
        });
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    });
}

function showToast(message) {
    const toastText = toast.querySelector('span');
    toastText.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.effect-card, .section-header, .hero-content, .hero-visual').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ===== Dynamic Content Loading =====
function loadDynamicContent() {
    // Load all sections dynamically
    categories.forEach(category => {
        if (category.id !== 'animations') { // Animations already in HTML
            createSection(category);
        }
    });
}

function createSection(category) {
    const section = document.createElement('section');
    section.id = category.id;
    section.className = 'section';
    
    section.innerHTML = `
        <div class="container">
            <div class="section-header">
                <h2><i class="fas ${category.icon}"></i> ${category.name}</h2>
                <p>${category.description}</p>
            </div>
            <div class="effects-grid" id="${category.id}-grid"></div>
        </div>
    `;
    
    dynamicContent.appendChild(section);
    renderEffects(category.id);
}

function renderEffects(categoryId) {
    const effects = effectsData[categoryId];
    const grid = document.getElementById(`${categoryId}-grid`);
    
    if (!effects || !grid) return;

    effects.forEach(effect => {
        const effectCard = createEffectCard(effect, categoryId);
        grid.appendChild(effectCard);
    });
}

function createEffectCard(effect, categoryId) {
    const card = document.createElement('div');
    card.className = 'effect-card';
    card.dataset.category = categoryId;
    card.dataset.name = effect.name.toLowerCase();
    card.dataset.description = effect.description.toLowerCase();

    // Determine preview content based on effect type
    let previewContent = '';
    
    if (effect.is3d) {
        // 3D effects
        if (effect.id === 'card-flip-3d') {
            previewContent = `
                <div class="demo-3d card-flip-3d">
                    <div class="card-inner">
                        <div class="card-front">
                            <i class="fas fa-image"></i>
                            <span>Front</span>
                        </div>
                        <div class="card-back">
                            <i class="fas fa-info-circle"></i>
                            <span>Back</span>
                        </div>
                    </div>
                </div>
            `;
        } else if (effect.id === 'cube-3d') {
            previewContent = `
                <div class="demo-3d cube-3d">
                    <div class="cube">
                        <div class="face front"><i class="fas fa-cube"></i></div>
                        <div class="face back"><i class="fas fa-cube"></i></div>
                        <div class="face right"><i class="fas fa-cube"></i></div>
                        <div class="face left"><i class="fas fa-cube"></i></div>
                        <div class="face top"><i class="fas fa-cube"></i></div>
                        <div class="face bottom"><i class="fas fa-cube"></i></div>
                    </div>
                </div>
            `;
        } else {
            previewContent = `
                <div class="demo-box ${effect.id}">
                    <i class="fas ${effect.icon}"></i>
                    <span>${effect.label}</span>
                </div>
            `;
        }
    } else if (effect.isText) {
        // Text effects
        previewContent = `
            <div class="demo-text ${effect.id}">
                ${effect.label}
            </div>
        `;
    } else if (effect.isLoading) {
        // Loading effects
        if (effect.id === 'spinner') {
            previewContent = `
                <div class="demo-loading spinner">
                    <div class="spinner-circle"></div>
                </div>
            `;
        } else if (effect.id === 'dot-pulse') {
            previewContent = `
                <div class="demo-loading dot-pulse">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                </div>
            `;
        } else if (effect.id === 'wave-loading') {
            previewContent = `
                <div class="demo-loading wave-loading">
                    <div class="wave"></div>
                    <div class="wave"></div>
                    <div class="wave"></div>
                    <div class="wave"></div>
                    <div class="wave"></div>
                </div>
            `;
        } else if (effect.id === 'progress-circle') {
            previewContent = `
                <div class="demo-loading progress-circle">
                    <svg viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" class="progress-ring"></circle>
                    </svg>
                </div>
            `;
        } else if (effect.id === 'bounce-loading') {
            previewContent = `
                <div class="demo-loading bounce-loading">
                    <div class="bounce-ball"></div>
                </div>
            `;
        } else if (effect.id === 'rotate-loading') {
            previewContent = `
                <div class="demo-loading rotate-loading">
                    <div class="rotate-square"></div>
                </div>
            `;
        } else {
            previewContent = `
                <div class="demo-box ${effect.id}">
                    <i class="fas ${effect.icon}"></i>
                    <span>${effect.label}</span>
                </div>
            `;
        }
    } else {
        // Default demo box
        previewContent = `
            <div class="demo-box ${effect.id}">
                <i class="fas ${effect.icon}"></i>
                <span>${effect.label}</span>
            </div>
        `;
    }

    card.innerHTML = `
        <div class="effect-preview">
            ${previewContent}
        </div>
        <div class="effect-info">
            <h3>${effect.name}</h3>
            <p>${effect.description}</p>
        </div>
        <div class="effect-actions">
            <button class="btn-code" data-target="${effect.id}-code">
                <i class="fas fa-code"></i> View Code
            </button>
            <button class="btn-copy" data-code="${effect.id}-code">
                <i class="fas fa-copy"></i> Copy
            </button>
        </div>
        <div class="code-snippet" id="${effect.id}-code">
            <pre><code class="language-css">${formatCode(effect.code)}</code></pre>
        </div>
    `;

    // Initialize code actions for this card
    const codeBtn = card.querySelector('.btn-code');
    const copyBtn = card.querySelector('.btn-copy');
    
    codeBtn.addEventListener('click', () => {
        const targetId = codeBtn.dataset.target;
        const codeSnippet = document.getElementById(targetId);
        
        if (codeSnippet) {
            codeSnippet.classList.toggle('active');
            codeBtn.innerHTML = codeSnippet.classList.contains('active') ?
                '<i class="fas fa-code"></i> Hide Code' :
                '<i class="fas fa-code"></i> View Code';
        }
    });

    copyBtn.addEventListener('click', () => {
        const codeId = copyBtn.dataset.code;
        const codeSnippet = document.getElementById(codeId);
        
        if (codeSnippet) {
            const code = codeSnippet.querySelector('code').textContent;
            copyToClipboard(code);
            showToast('Code copied to clipboard!');
        }
    });

    return card;
}

function formatCode(code) {
    // Simple code formatting - preserve newlines and indentation
    return code;
}

// ===== Filter and Search =====
function filterAndDisplayEffects() {
    const allCards = document.querySelectorAll('.effect-card');
    
    allCards.forEach(card => {
        const category = card.dataset.category;
        const name = card.dataset.name || '';
        const description = card.dataset.description || '';
        
        // Filter by category
        const categoryMatch = currentFilter === 'all' || category === currentFilter;
        
        // Filter by search
        const searchMatch = !currentSearch || 
                          name.includes(currentSearch) || 
                          description.includes(currentSearch);
        
        if (categoryMatch && searchMatch) {
            card.style.display = 'block';
            card.classList.add('animate-on-scroll');
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add debounced scroll handler for performance
const debouncedScroll = debounce(() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.effect-card:not(.animated)').forEach(el => {
        observer.observe(el);
    });
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ===== Export for testing =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initTheme,
        initNavigation,
        initSearch,
        initFilters,
        initCodeActions,
        copyToClipboard,
        showToast,
        filterAndDisplayEffects
    };
}
