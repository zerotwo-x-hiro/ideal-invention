// ===== CSS Effects Library - Main Application =====

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const searchIcon = document.getElementById('searchIcon');
const closeSearch = document.getElementById('closeSearch');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const closeModal = document.getElementById('closeModal');
const effectModal = document.getElementById('effectModal');
const modalTitle = document.getElementById('modalTitle');
const modalPreview = document.getElementById('modalPreview');
const modalDescription = document.getElementById('modalDescription');
const modalCode = document.getElementById('modalCode');
const copyModalCode = document.getElementById('copyModalCode');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const categoriesContainer = document.getElementById('categories-container');
const filterChips = document.getElementById('filterChips');
const randomEffectBtn = document.getElementById('randomEffectBtn');

// State
let currentFilter = 'all';
let currentSearch = '';
let allEffects = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSearch();
    initFilters();
    initModals();
    initRandomEffect();
    renderCategories();
    renderFilterChips();
    
    // Add smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ===== Theme =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
    });
}

// ===== Search =====
function initSearch() {
    searchIcon.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        currentSearch = '';
        filterAndDisplayEffects();
    });

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase().trim();
        filterAndDisplayEffects();
        
        if (currentSearch.length > 0) {
            searchResults.innerHTML = '';
            const matches = allEffects.filter(effect => 
                effect.name.toLowerCase().includes(currentSearch) ||
                effect.category.toLowerCase().includes(currentSearch)
            );
            
            if (matches.length > 0) {
                matches.slice(0, 5).forEach(effect => {
                    const resultItem = document.createElement('div');
                    resultItem.className = 'search-result-item';
                    resultItem.innerHTML = `
                        <i class="fas ${effect.icon}"></i>
                        <span>${effect.name}</span>
                        <span class="result-category">${effect.category}</span>
                    `;
                    resultItem.addEventListener('click', () => {
                        showEffectModal(effect);
                        searchOverlay.classList.remove('active');
                        searchInput.value = '';
                        currentSearch = '';
                    });
                    searchResults.appendChild(resultItem);
                });
            } else {
                searchResults.innerHTML = '<div class="no-results">No effects found</div>';
            }
        } else {
            searchResults.innerHTML = '';
        }
    });

    // Close search on outside click
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.classList.remove('active');
            searchInput.value = '';
            currentSearch = '';
            filterAndDisplayEffects();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchOverlay.classList.remove('active');
            effectModal.classList.remove('active');
            searchInput.value = '';
            currentSearch = '';
            filterAndDisplayEffects();
        }
    });
}

// ===== Filters =====
function initFilters() {
    // Will be populated by renderFilterChips
}

function renderFilterChips() {
    filterChips.innerHTML = '';
    
    // Add "All Effects" chip
    const allChip = document.createElement('button');
    allChip.className = `chip ${currentFilter === 'all' ? 'active' : ''}`;
    allChip.dataset.filter = 'all';
    allChip.innerHTML = '<i class="fas fa-th"></i> All Effects';
    allChip.addEventListener('click', () => {
        currentFilter = 'all';
        renderFilterChips();
        filterAndDisplayEffects();
    });
    filterChips.appendChild(allChip);

    // Add category chips
    effectsData.categories.forEach(category => {
        const chip = document.createElement('button');
        chip.className = `chip ${currentFilter === category.id ? 'active' : ''}`;
        chip.dataset.filter = category.id;
        chip.innerHTML = `<i class="fas ${category.icon}"></i> ${category.name}`;
        chip.addEventListener('click', () => {
            currentFilter = category.id;
            renderFilterChips();
            filterAndDisplayEffects();
        });
        filterChips.appendChild(chip);
    });
}

// ===== Categories and Effects Rendering =====
function renderCategories() {
    categoriesContainer.innerHTML = '';
    
    effectsData.categories.forEach(category => {
        const section = document.createElement('section');
        section.id = category.id;
        section.className = 'section';
        
        section.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas ${category.icon}"></i> ${category.name}</h2>
                    <p>${category.description || 'Explore amazing CSS effects.'}</p>
                </div>
                <div class="effects-grid" id="${category.id}-grid"></div>
            </div>
        `;
        
        categoriesContainer.appendChild(section);
        renderEffects(category.id);
    });
    
    // Store all effects for search
    allEffects = effectsData.effects;
}

function renderEffects(categoryId) {
    const effects = effectsData.effects.filter(e => e.category === categoryId);
    const grid = document.getElementById(`${categoryId}-grid`);
    
    if (!grid) return;
    
    effects.forEach(effect => {
        const card = createEffectCard(effect);
        grid.appendChild(card);
    });
}

function createEffectCard(effect) {
    const card = document.createElement('div');
    card.className = 'effect-card';
    card.dataset.category = effect.category;
    card.dataset.name = effect.name.toLowerCase();
    card.dataset.id = effect.id;
    
    // Determine preview type
    let previewHTML = '';
    switch (effect.preview) {
        case 'box':
            previewHTML = `<div class="demo-box ${effect.id}"><i class="fas ${effect.icon}"></i><span>${effect.name}</span></div>`;
            break;
        case 'text':
            previewHTML = `<div class="demo-text ${effect.id}">${effect.name}</div>`;
            break;
        case 'loading':
            previewHTML = `<div class="demo-loading ${effect.id}">${getLoadingPreview(effect.id)}</div>`;
            break;
        case 'button':
            previewHTML = `<button class="btn-demo ${effect.id}"><i class="fas ${effect.icon}"></i> ${effect.name}</button>`;
            break;
        case 'card':
            previewHTML = `<div class="demo-card ${effect.id}"><i class="fas ${effect.icon}"></i><span>${effect.name}</span></div>`;
            break;
        case 'bg':
            previewHTML = `<div class="demo-bg ${effect.id}"><i class="fas ${effect.icon}"></i><span>${effect.name}</span></div>`;
            break;
        case 'border':
            previewHTML = `<div class="demo-border ${effect.id}"><i class="fas ${effect.icon}"></i><span>${effect.name}</span></div>`;
            break;
        case '3d':
            previewHTML = get3DPreview(effect.id);
            break;
        default:
            previewHTML = `<div class="demo-box ${effect.id}"><i class="fas ${effect.icon}"></i><span>${effect.name}</span></div>`;
    }
    
    card.innerHTML = `
        <div class="effect-preview">
            ${previewHTML}
        </div>
        <div class="effect-info">
            <h3>${effect.name}</h3>
            <p>${effect.description || 'CSS effect with live demonstration.'}</p>
        </div>
        <div class="effect-actions">
            <button class="btn-action view-code" data-id="${effect.id}">
                <i class="fas fa-code"></i> View Code
            </button>
            <button class="btn-action copy-code" data-id="${effect.id}">
                <i class="fas fa-copy"></i> Copy
            </button>
        </div>
    `;
    
    // Add event listeners
    const viewBtn = card.querySelector('.view-code');
    const copyBtn = card.querySelector('.copy-code');
    
    viewBtn.addEventListener('click', () => showEffectModal(effect));
    copyBtn.addEventListener('click', () => copyEffectCode(effect));
    
    // Also make preview clickable
    const preview = card.querySelector('.effect-preview');
    preview.addEventListener('click', () => showEffectModal(effect));
    
    return card;
}

function getLoadingPreview(id) {
    const previews = {
        'spinner': '<div class="spinner-circle"></div>',
        'dot-pulse': '<div class="dot"></div><div class="dot"></div><div class="dot"></div>',
        'wave-loading': '<div class="wave"></div><div class="wave"></div><div class="wave"></div><div class="wave"></div><div class="wave"></div>',
        'progress-circle': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" class="progress-ring"></circle></svg>',
        'bounce-loading': '<div class="bounce-ball"></div>'
    };
    return previews[id] || '';
}

function get3DPreview(id) {
    const previews = {
        'card-flip-3d': '<div class="card-inner"><div class="card-front"><i class="fas fa-image"></i><span>Front</span></div><div class="card-back"><i class="fas fa-info-circle"></i><span>Back</span></div></div>',
        'cube-3d': '<div class="cube"><div class="face front"><i class="fas fa-cube"></i></div><div class="face back"><i class="fas fa-cube"></i></div><div class="face right"><i class="fas fa-cube"></i></div><div class="face left"><i class="fas fa-cube"></i></div><div class="face top"><i class="fas fa-cube"></i></div><div class="face bottom"><i class="fas fa-cube"></i></div></div>'
    };
    return previews[id] || '<div class="demo-box ' + id + '"><i class="fas ' + effectsData.effects.find(e => e.id === id)?.icon + '"></i></div>';
}

// ===== Modals =====
function initModals() {
    closeModal.addEventListener('click', () => {
        effectModal.classList.remove('active');
    });
    
    copyModalCode.addEventListener('click', () => {
        const code = modalCode.textContent;
        copyToClipboard(code);
        showToast('Code copied to clipboard!');
    });
    
    // Close modal on outside click
    effectModal.addEventListener('click', (e) => {
        if (e.target === effectModal) {
            effectModal.classList.remove('active');
        }
    });
}

function showEffectModal(effect) {
    modalTitle.textContent = effect.name;
    modalDescription.textContent = effect.description || 'CSS effect with live demonstration.';
    
    // Set preview
    modalPreview.innerHTML = '';
    const preview = createEffectCard(effect).querySelector('.effect-preview');
    modalPreview.appendChild(preview.cloneNode(true));
    
    // Set code with formatting
    modalCode.textContent = effect.code;
    
    // Apply syntax highlighting
    highlightCodeBlock(modalCode);
    
    effectModal.classList.add('active');
}

function copyEffectCode(effect) {
    copyToClipboard(effect.code);
    showToast('Code copied to clipboard!');
}

// ===== Random Effect =====
function initRandomEffect() {
    randomEffectBtn.addEventListener('click', () => {
        const randomEffect = effectsData.effects[Math.floor(Math.random() * effectsData.effects.length)];
        showEffectModal(randomEffect);
        
        // Scroll to the effect's category
        const categorySection = document.getElementById(randomEffect.category);
        if (categorySection) {
            categorySection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ===== Filter and Display =====
function filterAndDisplayEffects() {
    const allCards = document.querySelectorAll('.effect-card');
    
    allCards.forEach(card => {
        const category = card.dataset.category;
        const name = card.dataset.name || '';
        
        const categoryMatch = currentFilter === 'all' || category === currentFilter;
        const searchMatch = !currentSearch || name.includes(currentSearch);
        
        if (categoryMatch && searchMatch) {
            card.style.display = 'block';
            card.classList.add('visible');
        } else {
            card.style.display = 'none';
            card.classList.remove('visible');
        }
    });
}

// ===== Utility Functions =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    });
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function highlightCodeBlock(element) {
    // Simple CSS syntax highlighting
    const code = element.textContent;
    const highlighted = code
        .replace(/(\.[a-zA-Z][a-zA-Z0-9_-]*)/g, '<span class="token selector">$1</span>')
        .replace(/(#\w+)/g, '<span class="token selector">$1</span>')
        .replace(/([a-zA-Z-]+)\s*:/g, '<span class="token property">$1</span>:')
        .replace(/(\d+px|\d+rem|\d+em|\d+%|\d+vh|\d+vw)/g, '<span class="token value">$1</span>')
        .replace(/(@[a-zA-Z-]+)/g, '<span class="token atrule">$1</span>')
        .replace(/(\d+deg|\d+s|\d+ms)/g, '<span class="token value">$1</span>')
        .replace(/(\bfrom\b|\bto\b|\b0%\b|\b100%\b)/g, '<span class="token keyword">$1</span>')
        .replace(/(\{|\}|;|:|,)/g, '<span class="token punctuation">$1</span>')
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="token comment">$1</span>');
    
    element.innerHTML = highlighted;
}

// ===== Export for testing =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initTheme,
        initSearch,
        initFilters,
        initModals,
        renderCategories,
        renderFilterChips,
        filterAndDisplayEffects,
        copyToClipboard,
        showToast
    };
}
