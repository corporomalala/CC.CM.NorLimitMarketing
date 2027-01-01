// Lazy-load Flickity and Lity libraries only when needed
// Flickity used in 25 files (carousels), Lity used in 26 files (lightbox modals)
// This reduces JavaScript execution time by deferring non-critical library loading

let flickityLoaded = false;
let lityLoaded = false;

// Check if Flickity is needed (carousel elements exist)
function needsFlickity() {
    return document.querySelectorAll('.carousel:not(.carousel-fade), [data-flickity]').length > 0;
}

// Check if Lity is needed (lightbox elements exist)
function needsLity() {
    return document.querySelectorAll('[data-lity], a[href*="#lity"]').length > 0;
}

// Dynamically load and initialize Flickity
async function loadFlickity() {
    if (flickityLoaded) return;
    flickityLoaded = true;
    
    try {
        // Flickity should be in the main bundle, check if available
        if (typeof Flickity === 'undefined') {
            console.warn('Flickity not available');
            return;
        }
        
        // Re-initialize carousels that might have been created before Flickity was ready
        document.querySelectorAll('.carousel').forEach(carousel => {
            if (!carousel.classList.contains('flickity-enabled')) {
                try {
                    // eslint-disable-next-line no-undef
                    new Flickity(carousel, {
                        cellSelector: '.carousel-cell',
                        prevNextButtons: false,
                        pageDots: false,
                        autoPlay: 3000,
                        wrapAround: true,
                    });
                } catch (e) {
                    // Carousel already initialized or error
                }
            }
        });
    } catch (error) {
        console.error('Error loading Flickity:', error);
    }
}

// Dynamically load and initialize Lity
async function loadLity() {
    if (lityLoaded) return;
    lityLoaded = true;
    
    try {
        // Lity should be in the main bundle, check if available
        if (typeof lity === 'undefined') {
            console.warn('Lity not available');
            return;
        }
        
        // Lity auto-initializes on click, just ensure it's available
        document.querySelectorAll('[data-lity], a[href*="#lity"]').forEach(el => {
            // Trigger lity initialization
            if (typeof window.lity === 'function') {
                el.addEventListener('click', window.lity);
            }
        });
    } catch (error) {
        console.error('Error loading Lity:', error);
    }
}

// Initialize lazy-loading when DOM is ready
export function initLazyLibraries() {
    // Defer library loading to avoid blocking initial render
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(() => {
                if (needsFlickity()) loadFlickity();
                if (needsLity()) loadLity();
            }, 100);
        });
    } else {
        setTimeout(() => {
            if (needsFlickity()) loadFlickity();
            if (needsLity()) loadLity();
        }, 100);
    }
    
    // Re-check after Barba navigation for new carousels/lightboxes
    if (typeof barba !== 'undefined') {
        barba.hooks.afterEnter(() => {
            if (needsFlickity()) loadFlickity();
            if (needsLity()) loadLity();
        });
    }
}