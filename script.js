// NYARUGURU DISTRICT WEBSITE - JAVASCRIPT

// Language translations
const translations = {
    en: {
        hero_title: "The Sacred Heart of Rwanda's Nature",
        hero_subtitle: "Discover Spiritual Pilgrimage, Natural Wonders & Investment Opportunities",
        btn_explore: "Explore Tourism",
        btn_invest: "Invest Now",
        three_pillars: "Three Pillars of Nyaruguru",
        pillar_spiritual: "Spiritual Heritage",
        pillar_spiritual_desc: "Kibeho - Africa's only Vatican-approved Marian apparition site",
        pillar_nature: "Natural Wonders",
        pillar_nature_desc: "Nyungwe National Park with canopy walks and wildlife",
        pillar_growth: "Economic Growth",
        pillar_growth_desc: "Agriculture, hospitality, and infrastructure opportunities",
        learn_more: "Learn More →",
        stat_apparition: "Vatican-Approved Apparition Site",
        stat_species: "Species in Nyungwe",
        stat_sectors: "Administrative Sectors",
        stat_population: "Population"
    },
    rw: {
        hero_title: "Umutima w'Ubwenge bw'Ubukungu bwa Rwanda",
        hero_subtitle: "Kumenya Ubwiyunge, Ikinini cy'Ubukungu n'Amahirwe yo Kwinjira",
        btn_explore: "Reba Ubwiyunge",
        btn_invest: "Injira Kugira Neza",
        three_pillars: "Inzira Eshatu z'Intara y'Inyaruguru",
        pillar_spiritual: "Ubwiyunge",
        pillar_spiritual_desc: "Kibeho - Ikinini cyonyine cy'Ubwiyunge mu Afrika",
        pillar_nature: "Ikinini cy'Ubukungu",
        pillar_nature_desc: "Nyungwe - Inyamaswa n'ibiti",
        pillar_growth: "Iterambere ry'Ubukungu",
        pillar_growth_desc: "Ubwiyunge, Amahote n'Imigabane",
        learn_more: "Menya Byinshi →",
        stat_apparition: "Ikinini cy'Ubwiyunge",
        stat_species: "Inyamaswa mu Nyungwe",
        stat_sectors: "Akarere",
        stat_population: "Abantu"
    },
    fr: {
        hero_title: "Le Cœur Sacré de la Nature du Rwanda",
        hero_subtitle: "Découvrez le Pèlerinage Spirituel, les Merveilles Naturelles et les Opportunités d'Investissement",
        btn_explore: "Explorer le Tourisme",
        btn_invest: "Investir Maintenant",
        three_pillars: "Trois Piliers de Nyaruguru",
        pillar_spiritual: "Patrimoine Spirituel",
        pillar_spiritual_desc: "Kibeho - Seul site d'apparition mariale approuvé par le Vatican en Afrique",
        pillar_nature: "Merveilles Naturelles",
        pillar_nature_desc: "Parc National de Nyungwe avec promennade en canopée",
        pillar_growth: "Croissance Économique",
        pillar_growth_desc: "Opportunités agricoles, hôtelières et infrastructurelles",
        learn_more: "En Savoir Plus →",
        stat_apparition: "Site d'Apparition Approuvé",
        stat_species: "Espèces à Nyungwe",
        stat_sectors: "Secteurs Administratifs",
        stat_population: "Population"
    }
};

let currentLanguage = 'en';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupMobileMenu();
    setupLanguageSwitcher();
    animateOnScroll();
    initLazyLoading();
    preloadCriticalImages();
});

// Navigation
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
        closeMobileMenu();
    }
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const pageId = this.getAttribute('data-page') || this.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
            if (pageId) {
                navigateTo(pageId);
            }
        });
    });
}

// Mobile Menu
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking on a link
    const menuLinks = navMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

function closeMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.remove('active');
}

// Language Switcher
function setupLanguageSwitcher() {
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            switchLanguage(this.value);
        });
    }
}

function switchLanguage(lang) {
    currentLanguage = lang;
    updatePageTranslations();
    localStorage.setItem('selectedLanguage', lang);
}

function updatePageTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

// Load saved language
function loadSavedLanguage() {
    const saved = localStorage.getItem('selectedLanguage');
    if (saved && saved !== 'en') {
        currentLanguage = saved;
        const select = document.getElementById('languageSelect');
        if (select) select.value = saved;
        updatePageTranslations();
    }
}

// Scroll animations
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    const cards = document.querySelectorAll('.pillar-card, .plan-card, .investment-card, .opp-card, .news-card');
    cards.forEach(card => observer.observe(card));
}

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
    
    loadSavedLanguage();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#visit' && href !== '#invest' && href !== '#government') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Dropdown menu for mobile
document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.nav-link');
        if (toggle) {
            toggle.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                }
            });
        }
    });
});

// Animate numbers on stats section
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        
        if (!isNaN(numericValue)) {
            let currentValue = 0;
            const increment = Math.ceil(numericValue / 50);
            const interval = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    stat.textContent = finalValue;
                    clearInterval(interval);
                } else {
                    stat.textContent = currentValue + '+';
                }
            }, 30);
        }
    });
}

// Trigger number animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateNumbers();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// ========== BOOKING SYSTEM FUNCTIONS ==========

// Switch booking tabs
function switchBookingTab(tabName) {
    // Hide all sections
    document.querySelectorAll('.booking-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active from all tabs
    document.querySelectorAll('.booking-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(tabName + '-booking');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Activate clicked tab
    event.target.closest('.booking-tab').classList.add('active');
}

// Open booking modal
function openBookingModal(hotelName, price) {
    const modal = document.getElementById('bookingModal');
    document.getElementById('modalPropertyName').textContent = hotelName;
    document.getElementById('modalPrice').textContent = '$' + price;
    document.getElementById('modalTotal').textContent = '$' + price;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Open parking modal
function openParkingModal(parkingName, price) {
    const modal = document.getElementById('parkingModal');
    document.getElementById('modalParkingName').textContent = parkingName;
    document.getElementById('modalParkingPrice').textContent = '$' + price;
    document.getElementById('modalParkingTotal').textContent = '$' + price;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Open tour modal
function openTourModal(tourName, price) {
    const modal = document.getElementById('tourModal');
    document.getElementById('modalTourName').textContent = tourName;
    document.getElementById('modalTourPrice').textContent = '$' + price;
    document.getElementById('modalTourTotal').textContent = '$' + price;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Handle booking form submissions
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const parkingForm = document.getElementById('parkingForm');
    const tourForm = document.getElementById('tourForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('🎉 Booking confirmed! You will receive a confirmation email shortly.');
            closeModal('bookingModal');
            this.reset();
        });
    }
    
    if (parkingForm) {
        parkingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('🎉 Parking reservation confirmed! Check your email for details.');
            closeModal('parkingModal');
            this.reset();
        });
    }
    
    if (tourForm) {
        tourForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('🎉 Tour booked successfully! We will contact you to confirm the details.');
            closeModal('tourModal');
            this.reset();
        });
    }
});

// ========== CHAT WIDGET FUNCTIONS ==========

let chatOpen = false;

function toggleChat() {
    const chatBody = document.getElementById('chatBody');
    chatOpen = !chatOpen;
    
    if (chatOpen) {
        chatBody.classList.add('active');
        document.querySelector('.chat-badge').style.display = 'none';
    } else {
        chatBody.classList.remove('active');
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "Thank you for your message! How can I assist you with your visit to Nyaruguru?",
                "I'd be happy to help! Would you like to book a hotel or tour?",
                "Great question! Let me connect you with our team for detailed information.",
                "You can also call us at +250 788 123 456 for immediate assistance."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addChatMessage(randomResponse, 'bot');
        }, 1000);
    }
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === 'user' ? 'user' : 'robot'}"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function sendQuickReply(message) {
    addChatMessage(message, 'user');
    
    setTimeout(() => {
        let response = '';
        if (message.includes('hotel')) {
            response = "Great! We have several hotels available. Click the 'Book Now' button in the navigation to see all options and make a reservation.";
        } else if (message.includes('Tour')) {
            response = "We offer amazing tours including Kibeho Pilgrimage, Nyungwe Canopy Walk, and Tea Plantation visits. Would you like to book one?";
        } else if (message.includes('Contact')) {
            response = "You can reach us at: Phone: +250 788 123 456, Email: info@nyaruguru.gov.rw, or visit our Contact page.";
        }
        addChatMessage(response, 'bot');
    }, 800);
}

// Chat input enter key
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// ========== SCROLL TO TOP BUTTON ==========

window.addEventListener('scroll', function() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========== SEARCH FUNCTIONALITY ==========

function openSearch() {
    const searchOverlay = document.getElementById('searchOverlay');
    if (searchOverlay) {
        searchOverlay.classList.add('active');
        document.getElementById('searchInput').focus();
    }
}

function closeSearch() {
    const searchOverlay = document.getElementById('searchOverlay');
    if (searchOverlay) {
        searchOverlay.classList.remove('active');
    }
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const query = searchInput.value.toLowerCase();
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    // Sample search data
    const searchData = [
        { title: 'Kibeho Sanctuary Hotel', description: 'Comfortable accommodation near the pilgrimage site', page: 'booking' },
        { title: 'Nyungwe Canopy Walk Tour', description: 'Experience the forest from 50 meters high', page: 'booking' },
        { title: 'Education Development', description: 'Learn about our schools and programs', page: 'education' },
        { title: 'Healthcare Services', description: 'Modern hospitals and health centers', page: 'healthcare' },
        { title: 'Tea Plantation Tours', description: 'Visit our premium tea estates', page: 'tea-industry' },
        { title: 'Investment Opportunities', description: 'Discover business opportunities in Nyaruguru', page: 'opportunities' },
        { title: 'Parking Reservations', description: 'Reserve secure parking spaces', page: 'booking' },
        { title: 'Contact Information', description: 'Get in touch with us', page: 'contact' }
    ];
    
    const results = searchData.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
    );
    
    if (results.length > 0) {
        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" onclick="navigateTo('${result.page}'); closeSearch();">
                <h4>${result.title}</h4>
                <p>${result.description}</p>
            </div>
        `).join('');
    } else {
        searchResults.innerHTML = '<p style="padding: 1rem; text-align: center; color: var(--text-light);">No results found</p>';
    }
}

// Keyboard shortcut for search (Ctrl/Cmd + K)
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
    }
    
    // Close search with Escape
    if (e.key === 'Escape') {
        closeSearch();
    }
});

// ========== ENHANCED ANIMATIONS ==========

// Parallax effect on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.scrollY;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Intersection Observer for fade-in animations
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', function() {
    const fadeElements = document.querySelectorAll('.hotel-card, .parking-card, .tour-card, .program-card, .hospital-card');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        fadeInObserver.observe(el);
    });
});

// ========== NOTIFICATION SYSTEM ==========

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary)' : 'var(--accent)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// ========== ADVANCED LAZY LOADING SYSTEM ==========

/**
 * Initialize lazy loading for all images
 * Uses Intersection Observer API for optimal performance
 */
function initLazyLoading() {
    // Check if browser supports Intersection Observer
    if (!('IntersectionObserver' in window)) {
        // Fallback: load all images immediately
        loadAllImages();
        return;
    }

    // Configuration for Intersection Observer
    const imageObserverConfig = {
        // Start loading 200px before image enters viewport
        rootMargin: '200px 0px',
        threshold: 0.01
    };

    // Create observer for background images
    const bgImageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                loadBackgroundImage(element);
                observer.unobserve(element);
            }
        });
    }, imageObserverConfig);

    // Create observer for regular img tags
    const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                loadImage(img);
                observer.unobserve(img);
            }
        });
    }, imageObserverConfig);

    // Observe all elements with data-bg attribute
    const bgElements = document.querySelectorAll('[data-bg]');
    bgElements.forEach(el => bgImageObserver.observe(el));

    // Observe all lazy images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => imgObserver.observe(img));

    // Also observe images added dynamically
    observeDynamicImages(bgImageObserver, imgObserver);
}

/**
 * Load background image for an element
 */
function loadBackgroundImage(element) {
    const imageUrl = element.getAttribute('data-bg');
    
    if (!imageUrl) return;

    // Create a new image to preload
    const img = new Image();
    
    img.onload = function() {
        // Set background image
        element.style.backgroundImage = `url('${imageUrl}')`;
        element.classList.add('loaded');
        
        // Remove data-bg attribute to prevent reloading
        element.removeAttribute('data-bg');
    };

    img.onerror = function() {
        console.warn(`Failed to load image: ${imageUrl}`);
        element.classList.add('loaded'); // Remove loading state even on error
    };

    // Start loading
    img.src = imageUrl;
}

/**
 * Load regular img element
 */
function loadImage(img) {
    const src = img.getAttribute('data-src') || img.src;
    
    if (!src) return;

    img.onload = function() {
        img.classList.add('loaded');
    };

    img.onerror = function() {
        console.warn(`Failed to load image: ${src}`);
        img.classList.add('loaded');
    };

    if (img.getAttribute('data-src')) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
    }
}

/**
 * Observe dynamically added images (for SPAs)
 */
function observeDynamicImages(bgObserver, imgObserver) {
    // Watch for new elements being added to the DOM
    const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (node.nodeType === 1) { // Element node
                    // Check if the node itself has data-bg
                    if (node.hasAttribute && node.hasAttribute('data-bg')) {
                        bgObserver.observe(node);
                    }
                    
                    // Check if the node is a lazy image
                    if (node.tagName === 'IMG' && node.getAttribute('loading') === 'lazy') {
                        imgObserver.observe(node);
                    }
                    
                    // Check children
                    const bgChildren = node.querySelectorAll ? node.querySelectorAll('[data-bg]') : [];
                    bgChildren.forEach(el => bgObserver.observe(el));
                    
                    const lazyImgs = node.querySelectorAll ? node.querySelectorAll('img[loading="lazy"]') : [];
                    lazyImgs.forEach(img => imgObserver.observe(img));
                }
            });
        });
    });

    // Start observing
    mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
}

/**
 * Fallback: Load all images immediately (for old browsers)
 */
function loadAllImages() {
    // Load all background images
    const bgElements = document.querySelectorAll('[data-bg]');
    bgElements.forEach(el => loadBackgroundImage(el));

    // Load all lazy images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => loadImage(img));
}

/**
 * Preload critical above-the-fold images
 * These images should load immediately for better perceived performance
 */
function preloadCriticalImages() {
    const criticalImages = [
        'images/e9.jpg', // Hero image
        'images/hoteli.jfif' // Featured hotel
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

/**
 * Convert inline background images to lazy-loadable format
 * Call this function to convert existing inline styles
 */
function convertInlineStylesToLazy() {
    const elements = document.querySelectorAll('[style*="background"]');
    
    elements.forEach(el => {
        const style = el.getAttribute('style');
        const urlMatch = style.match(/url\(['"]?([^'"]+)['"]?\)/);
        
        if (urlMatch && urlMatch[1]) {
            const imageUrl = urlMatch[1];
            
            // Remove inline background
            const newStyle = style.replace(/background[^;]*;?/g, '');
            el.setAttribute('style', newStyle);
            
            // Add data-bg attribute
            el.setAttribute('data-bg', imageUrl);
        }
    });
    
    // Reinitialize lazy loading for converted elements
    initLazyLoading();
}

/**
 * Utility: Check if image is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Performance monitoring
 */
function logImagePerformance() {
    if ('performance' in window && 'getEntriesByType' in performance) {
        const images = performance.getEntriesByType('resource').filter(r => r.initiatorType === 'img');
        console.log('Image Loading Performance:', {
            totalImages: images.length,
            totalSize: (images.reduce((sum, img) => sum + img.transferSize, 0) / 1024).toFixed(2) + ' KB',
            avgLoadTime: (images.reduce((sum, img) => sum + img.duration, 0) / images.length).toFixed(2) + ' ms'
        });
    }
}

// Export functions for external use
window.lazyLoadUtils = {
    init: initLazyLoading,
    convertInlineStyles: convertInlineStylesToLazy,
    preloadCritical: preloadCriticalImages,
    logPerformance: logImagePerformance
};
