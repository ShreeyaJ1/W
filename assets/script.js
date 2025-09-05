// Sweet Crumbs Bakery - JavaScript functionality
// EDIT HERE: All dynamic content loading and interactions

document.addEventListener('DOMContentLoaded', function() {
    // Load content from JSON file
    loadContent();
    
    // Initialize smooth scrolling for navigation
    initSmoothScrolling();
    
    // Initialize copy address functionality
    initCopyAddress();
    
    // Initialize gallery hover effects
    initGalleryEffects();
});

/**
 * EDIT HERE: Load all content from assets/content.json
 */
async function loadContent() {
    try {
        const response = await fetch('assets/content.json');
        const content = await response.json();
        
        // Populate site information
        populateSiteInfo(content.site);
        
        // Populate hero section
        populateHero(content.hero);
        
        // Populate highlights section
        populateHighlights(content.highlights);
        
        // Populate gallery
        populateGallery(content.gallery);
        
        // Populate menu
        populateMenu(content.menu);
        
        // Populate about section
        populateAbout(content.about);
        
        // Populate testimonials
        populateTestimonials(content.testimonials);
        
        // Populate contact section
        populateContact(content.contact, content.about);
        
        // Populate footer and social links
        populateFooter(content.site, content.social);
        
    } catch (error) {
        console.error('Error loading content:', error);
        // Fallback content could be added here
    }
}

/**
 * EDIT HERE: Populate site-wide information
 */
function populateSiteInfo(siteData) {
    // Update logo and site name
    const logo = document.getElementById('site-logo');
    const siteName = document.getElementById('site-name');
    
    if (logo && siteData.logo) {
        logo.src = siteData.logo;
        logo.alt = `${siteData.bakeryName} Logo`;
    }
    
    if (siteName && siteData.bakeryName) {
        siteName.textContent = siteData.bakeryName;
    }
    
    // Update page title
    if (siteData.bakeryName && siteData.tagline) {
        document.title = `${siteData.bakeryName} - ${siteData.tagline}`;
    }
}

/**
 * EDIT HERE: Populate hero section
 */
function populateHero(heroData) {
    const title = document.getElementById('hero-title');
    const subtitle = document.getElementById('hero-subtitle');
    const background = document.getElementById('hero-bg');
    
    if (title && heroData.title) {
        title.textContent = heroData.title;
    }
    
    if (subtitle && heroData.subtitle) {
        subtitle.textContent = heroData.subtitle;
    }
    
    if (background && heroData.background) {
        background.src = heroData.background;
        background.alt = 'Fresh baked goods and pastries';
    }
}

/**
 * EDIT HERE: Populate highlights section
 */
function populateHighlights(highlightsData) {
    const container = document.getElementById('highlights-grid');
    if (!container || !highlightsData) return;
    
    container.innerHTML = '';
    
    highlightsData.forEach(highlight => {
        const item = document.createElement('div');
        item.className = 'highlight-item';
        
        item.innerHTML = `
            <img src="${highlight.icon}" alt="${highlight.title} icon" class="highlight-icon">
            <h3 class="highlight-title">${highlight.title}</h3>
            <p class="highlight-text">${highlight.text}</p>
        `;
        
        container.appendChild(item);
    });
}

/**
 * EDIT HERE: Populate gallery section
 */
function populateGallery(galleryData) {
    const container = document.getElementById('gallery-grid');
    if (!container || !galleryData) return;
    
    container.innerHTML = '';
    
    galleryData.forEach((imagePath, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = `Gallery image ${index + 1} - Fresh baked goods`;
        img.loading = 'lazy'; // Performance optimization
        
        item.appendChild(img);
        container.appendChild(item);
    });
}

/**
 * EDIT HERE: Populate menu section
 */
function populateMenu(menuData) {
    const container = document.getElementById('menu-sections');
    if (!container || !menuData || !menuData.sections) return;
    
    container.innerHTML = '';
    
    menuData.sections.forEach(section => {
        const sectionElement = document.createElement('div');
        sectionElement.className = 'menu-section';
        
        const title = document.createElement('h3');
        title.className = 'menu-section-title';
        title.textContent = section.name;
        
        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'menu-items';
        
        section.items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'menu-item';
            
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="menu-item-image" loading="lazy">
                <div class="menu-item-details">
                    <div class="menu-item-name">${item.name}</div>
                    <div class="menu-item-price">${item.price}</div>
                </div>
            `;
            
            itemsContainer.appendChild(itemElement);
        });
        
        sectionElement.appendChild(title);
        sectionElement.appendChild(itemsContainer);
        container.appendChild(sectionElement);
    });
}

/**
 * EDIT HERE: Populate about section
 */
function populateAbout(aboutData) {
    if (!aboutData) return;
    
    // Owner photo and story
    const ownerPhoto = document.getElementById('owner-photo');
    const aboutStory = document.getElementById('about-story');
    
    if (ownerPhoto && aboutData.ownerPhoto) {
        ownerPhoto.src = aboutData.ownerPhoto;
        ownerPhoto.alt = `${aboutData.ownerName} - Owner`;
    }
    
    if (aboutStory && aboutData.story) {
        aboutStory.textContent = aboutData.story;
    }
    
    // Contact information
    const elements = {
        'contact-address': aboutData.address,
        'contact-hours': aboutData.hours,
        'contact-phone': aboutData.phone,
        'contact-email': aboutData.email
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element && value) {
            if (id === 'contact-phone') {
                element.href = `tel:${value}`;
                element.textContent = value;
            } else if (id === 'contact-email') {
                element.href = `mailto:${value}`;
                element.textContent = value;
            } else {
                element.textContent = value;
            }
        }
    });
}

/**
 * EDIT HERE: Populate testimonials section
 */
function populateTestimonials(testimonialsData) {
    const container = document.getElementById('testimonials-container');
    if (!container || !testimonialsData) return;
    
    container.innerHTML = '';
    
    testimonialsData.forEach(testimonial => {
        const item = document.createElement('div');
        item.className = 'testimonial';
        
        item.innerHTML = `
            <p class="testimonial-quote">${testimonial.quote}</p>
            <div class="testimonial-author">— ${testimonial.author}</div>
        `;
        
        container.appendChild(item);
    });
}

/**
 * EDIT HERE: Populate contact section
 */
function populateContact(contactData, aboutData) {
    if (!contactData) return;
    
    const cta = document.getElementById('contact-cta');
    const mapImage = document.getElementById('map-image');
    const finalAddress = document.getElementById('final-address');
    
    if (cta && contactData.cta) {
        cta.textContent = contactData.cta;
    }
    
    if (mapImage && contactData.mapImage) {
        mapImage.src = contactData.mapImage;
    }
    
    if (finalAddress && aboutData && aboutData.address) {
        finalAddress.textContent = aboutData.address;
    }
}

/**
 * EDIT HERE: Populate footer and social links
 */
function populateFooter(siteData, socialData) {
    const footerName = document.getElementById('footer-name');
    
    if (footerName && siteData && siteData.bakeryName) {
        footerName.textContent = siteData.bakeryName;
    }
    
    // Social links
    if (socialData) {
        const socialLinks = {
            'social-instagram': socialData.instagram,
            'social-facebook': socialData.facebook,
            'social-whatsapp': socialData.whatsapp
        };
        
        Object.entries(socialLinks).forEach(([id, url]) => {
            const element = document.getElementById(id);
            if (element && url) {
                element.href = url;
            }
        });
    }
}

/**
 * EDIT HERE: Initialize smooth scrolling for navigation links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * EDIT HERE: Initialize copy address functionality
 */
function initCopyAddress() {
    const copyButton = document.getElementById('copy-address');
    
    if (copyButton) {
        copyButton.addEventListener('click', async function() {
            const addressElement = document.getElementById('contact-address');
            
            if (addressElement) {
                const address = addressElement.textContent;
                
                try {
                    await navigator.clipboard.writeText(address);
                    
                    // Visual feedback
                    const originalText = this.textContent;
                    this.textContent = '✓';
                    this.style.backgroundColor = '#28a745';
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.backgroundColor = '';
                    }, 2000);
                    
                } catch (err) {
                    console.error('Failed to copy address:', err);
                    // Fallback for browsers that don't support clipboard API
                    alert(`Address: ${address}`);
                }
            }
        });
    }
}

/**
 * EDIT HERE: Initialize gallery hover effects and lazy loading
 */
function initGalleryEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Add intersection observer for performance
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target.querySelector('img');
                    if (img && img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(entry.target);
                    }
                }
            });
        });
        
        galleryItems.forEach(item => {
            imageObserver.observe(item);
        });
    }
}

/**
 * EDIT HERE: Utility function to handle responsive behavior
 */
function handleResponsiveLayout() {
    const mobileBreakpoint = 768;
    const isMobile = window.innerWidth <= mobileBreakpoint;
    
    // Add mobile class to body for conditional styling
    document.body.classList.toggle('mobile', isMobile);
    
    // Adjust navigation for mobile
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.classList.toggle('nav-mobile', isMobile);
    }
}

// Handle window resize
window.addEventListener('resize', handleResponsiveLayout);

// Initialize responsive layout on load
handleResponsiveLayout();

/**
 * EDIT HERE: Error handling for missing images
 */
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        // Replace broken images with a placeholder
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y0YTZjZCIvPjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4=';
        e.target.alt = 'Image not found';
    }
}, true);

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadContent,
        initSmoothScrolling,
        initCopyAddress
    };
}