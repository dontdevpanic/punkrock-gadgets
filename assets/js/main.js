/* ============================================
   MAIN.JS - PUNKROCK GADGETS
   ============================================ */

// ==== MOBILE NAVIGATION ====
const burgerBtn = document.querySelector('.burger-btn');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-links a');

// Toggle mobile menu
burgerBtn?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burgerBtn.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.classList.toggle('menu-open');
});

// Close menu when clicking a link
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burgerBtn.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        burgerBtn.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});


// ==== SMOOTH SCROLL ====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip empty # and #top (handled separately)
        if (href === '#' || href === '#top') {
            if (href === '#top') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerOffset = 80; // Nav height
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});


// ==== SCROLLSPY - Active Nav Links ====
const sections = document.querySelectorAll('section[id]');
const navLinksArray = Array.from(document.querySelectorAll('.nav-links a'));

function updateActiveLink() {
    let currentSection = '';
    const scrollPosition = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Update active class
    navLinksArray.forEach(link => {
        link.classList.remove('active');
        
        // Check if link href matches current section
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
    
    // Special case: Home link active when at top
    if (window.pageYOffset < 200) {
        navLinksArray.forEach(link => {
            if (link.getAttribute('href') === '#' || link.textContent.trim() === 'Home') {
                link.classList.add('active');
            }
        });
    }
}

// Throttle scroll events for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveLink();
        toggleToTopButton();
    });
});

// Initial call
updateActiveLink();


// ==== TO-TOP BUTTON ====
const toTopBtn = document.querySelector('.to-top-btn');
const scrollThreshold = 300; // Show button after 300px scroll

function toggleToTopButton() {
    if (window.pageYOffset > scrollThreshold) {
        toTopBtn.classList.add('visible');
    } else {
        toTopBtn.classList.remove('visible');
    }
}

// Initial call
toggleToTopButton();


// ==== CART BUTTON FEEDBACK (Optional) ====
const cartButtons = document.querySelectorAll('.cart-btn');

cartButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Visual feedback
        const originalText = this.textContent;
        this.textContent = 'Added! ✓';
        this.style.pointerEvents = 'none';
        
        // Reset after 1.5 seconds
        setTimeout(() => {
            this.textContent = originalText;
            this.style.pointerEvents = 'auto';
        }, 1500);
    });
});


// ==== FORM VALIDATION (Optional) ====
const contactForm = document.querySelector('.contact-form');

contactForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields! 🎸');
        return;
    }
    
    // Success feedback
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sent! We\'ll be in touch ⚡';
    submitBtn.style.pointerEvents = 'none';
    
    // Reset form
    this.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.pointerEvents = 'auto';
    }, 3000);
});
