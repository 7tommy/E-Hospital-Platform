// Loader functionality

// Show full page loader
function showFullPageLoader(message = 'Loading...') {
    const loader = document.createElement('div');
    loader.className = 'full-page-loader';
    loader.id = 'fullPageLoader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <div class="loader-text">${message}</div>
        </div>
    `;
    document.body.appendChild(loader);
}

// Hide full page loader
function hideFullPageLoader() {
    const loader = document.getElementById('fullPageLoader');
    if (loader) {
        loader.remove();
    }
}

// Show button loader
function showButtonLoader(button, text = 'Loading...') {
    if (!button) return;
    
    button.dataset.originalText = button.innerHTML;
    button.innerHTML = `
        <div class="btn-loader">
            <div class="spinner"></div>
            <span>${text}</span>
        </div>
    `;
    button.disabled = true;
}

// Hide button loader
function hideButtonLoader(button) {
    if (!button) return;
    
    button.innerHTML = button.dataset.originalText || '';
    button.disabled = false;
    delete button.dataset.originalText;
}

// Create futuristic loader element
function createFuturisticLoader(size = 'medium', text = '') {
    const loader = document.createElement('div');
    loader.className = `futuristic-loader ${size}`;
    loader.innerHTML = `
        <div class="spinner"></div>
        ${text ? `<span class="loader-text">${text}</span>` : ''}
    `;
    return loader;
}

// Create pulse loader element
function createPulseLoader() {
    const loader = document.createElement('div');
    loader.className = 'pulse-loader';
    loader.innerHTML = `
        <div class="pulse"></div>
        <div class="pulse"></div>
        <div class="pulse"></div>
    `;
    return loader;
}

// Create wave loader element
function createWaveLoader() {
    const loader = document.createElement('div');
    loader.className = 'wave-loader';
    loader.innerHTML = `
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
    `;
    return loader;
}

// Create skeleton loader
function createSkeletonLoader(type = 'text', count = 1) {
    const container = document.createElement('div');
    
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = `skeleton-loader ${type}`;
        container.appendChild(skeleton);
    }
    
    return container;
}

// Create progress loader
function createProgressLoader() {
    const loader = document.createElement('div');
    loader.className = 'progress-loader';
    loader.innerHTML = `
        <div class="progress-bar"></div>
    `;
    return loader;
}

// Show loading overlay for specific element
function showElementLoader(element, message = 'Loading...') {
    if (!element) return;
    
    const overlay = document.createElement('div');
    overlay.className = 'element-loader-overlay';
    overlay.innerHTML = `
        <div class="element-loader-content">
            <div class="futuristic-loader medium">
                <div class="spinner"></div>
            </div>
            <div class="element-loader-text">${message}</div>
        </div>
    `;
    
    element.style.position = 'relative';
    element.appendChild(overlay);
    
    return overlay;
}

// Hide element loader
function hideElementLoader(element) {
    if (!element) return;
    
    const overlay = element.querySelector('.element-loader-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Loading state manager
class LoadingManager {
    constructor() {
        this.loadingStates = new Map();
    }
    
    // Start loading for a specific key
    startLoading(key, element = null) {
        this.loadingStates.set(key, { startTime: Date.now(), element });
        
        if (element) {
            showElementLoader(element);
        }
    }
    
    // Stop loading for a specific key
    stopLoading(key) {
        const state = this.loadingStates.get(key);
        if (state && state.element) {
            hideElementLoader(state.element);
        }
        this.loadingStates.delete(key);
    }
    
    // Check if loading for a specific key
    isLoading(key) {
        return this.loadingStates.has(key);
    }
    
    // Get loading duration for a specific key
    getLoadingDuration(key) {
        const state = this.loadingStates.get(key);
        if (state) {
            return Date.now() - state.startTime;
        }
        return 0;
    }
    
    // Stop all loading states
    stopAllLoading() {
        this.loadingStates.forEach((state, key) => {
            this.stopLoading(key);
        });
    }
}

// Global loading manager instance
const loadingManager = new LoadingManager();

// Export functions to global scope
window.showFullPageLoader = showFullPageLoader;
window.hideFullPageLoader = hideFullPageLoader;
window.showButtonLoader = showButtonLoader;
window.hideButtonLoader = hideButtonLoader;
window.createFuturisticLoader = createFuturisticLoader;
window.createPulseLoader = createPulseLoader;
window.createWaveLoader = createWaveLoader;
window.createSkeletonLoader = createSkeletonLoader;
window.createProgressLoader = createProgressLoader;
window.showElementLoader = showElementLoader;
window.hideElementLoader = hideElementLoader;
window.loadingManager = loadingManager;
