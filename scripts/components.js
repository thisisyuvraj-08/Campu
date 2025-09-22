// Component Interactions for CampusConnect
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    initializeThemeToggle();
    
    // Search Bar Animation
    initializeSearchBar();
    
    // Category Card Interactions
    initializeCategoryCards();
    
    // Listing Card Interactions
    initializeListingCards();
    
    // Poll and Confession Interactions
    initializePollInteractions();
    
    // Mobile Menu Toggle
    initializeMobileMenu();
    
    // Animate elements on scroll
    initializeScrollAnimations();
    
    // Initialize all interactive components
    initializeInteractiveComponents();
});

// Theme Toggle Functionality
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add animation to toggle button
        themeToggle.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'rotate(0deg)';
        }, 300);
    });
}

// Search Bar Animation
function initializeSearchBar() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    
    const placeholderTexts = [
        "Search books, cycles, lab coats...",
        "Find tutors, freelancers, services...",
        "Look for lost items or post found ones...",
        "Browse polls, confessions, campus buzz..."
    ];
    
    let currentIndex = 0;
    
    // Animate placeholder text
    setInterval(() => {
        searchInput.placeholder = placeholderTexts[currentIndex];
        currentIndex = (currentIndex + 1) % placeholderTexts.length;
    }, 3000);
    
    // Add focus effects
    searchInput.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
}

// Category Card Interactions
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-lift');
            
            // Add a subtle glow effect
            const icon = this.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-lift');
            
            const icon = this.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
        
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // In a real app, this would navigate to the category page
            const category = this.getAttribute('data-category');
            console.log(`Navigating to ${category} category`);
        });
    });
}

// Listing Card Interactions
function initializeListingCards() {
    const favoriteButtons = document.querySelectorAll('.btn-favorite');
    const contactButtons = document.querySelectorAll('.btn-contact');
    
    // Favorite button functionality
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                this.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="currentColor"/>
                    </svg>
                `;
            } else {
                this.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="currentColor"/>
                    </svg>
                `;
            }
        });
    });
    
    // Contact button functionality
    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Add pulse animation
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 600);
            
            // In a real app, this would open a chat modal
            const listingCard = this.closest('.listing-card');
            const itemName = listingCard.querySelector('h3').textContent;
            console.log(`Contacting seller about: ${itemName}`);
        });
    });
    
    // Listing card click to view details
    const listingCards = document.querySelectorAll('.listing-card');
    listingCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // In a real app, this would navigate to the listing detail page
            const itemName = this.querySelector('h3').textContent;
            console.log(`Viewing details for: ${itemName}`);
        });
    });
}

// Poll and Confession Interactions
function initializePollInteractions() {
    const voteButtons = document.querySelectorAll('.btn-vote');
    const likeButtons = document.querySelectorAll('.btn-like');
    const dislikeButtons = document.querySelectorAll('.btn-dislike');
    
    // Vote button functionality
    voteButtons.forEach(button => {
        button.addEventListener('click', function() {
            // In a real app, this would submit a vote
            const pollCard = this.closest('.poll-card');
            const pollQuestion = pollCard.querySelector('h3').textContent;
            console.log(`Voting on: ${pollQuestion}`);
            
            // Show temporary feedback
            const originalText = this.textContent;
            this.textContent = 'Voted!';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        });
    });
    
    // Like/Dislike functionality
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const countElement = this.querySelector('span');
            let count = parseInt(countElement.textContent);
            countElement.textContent = count + 1;
            
            // Visual feedback
            this.style.color = '#10b981';
            this.style.borderColor = '#10b981';
            
            setTimeout(() => {
                this.style.color = '';
                this.style.borderColor = '';
            }, 1000);
        });
    });
    
    dislikeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const countElement = this.querySelector('span');
            let count = parseInt(countElement.textContent);
            countElement.textContent = count + 1;
            
            // Visual feedback
            this.style.color = '#ef4444';
            this.style.borderColor = '#ef4444';
            
            setTimeout(() => {
                this.style.color = '';
                this.style.borderColor = '';
            }, 1000);
        });
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const nav = document.querySelector('.nav');
    const headerActions = document.querySelector('.header-actions');
    
    if (!mobileMenuToggle || !nav) return;
    
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        
        if (headerActions) {
            headerActions.classList.toggle('active');
        }
        
        // Animate hamburger icon
        const spans = this.querySelectorAll('span');
        if (this.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    // Add staggered animation to elements when they come into view
    const animatedElements = document.querySelectorAll('.category-card, .listing-card, .poll-card, .confession-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Initialize all interactive components
function initializeInteractiveComponents() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add animation to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s infinite';
        });
        
        ctaButton.addEventListener('mouseleave', function() {
            this.style.animation = 'pulse 2s infinite';
        });
    }
    
    // Add animation to hero rocket
    const rocket = document.querySelector('.rocket');
    if (rocket) {
        rocket.addEventListener('mouseenter', function() {
            this.style.animation = 'bounce 0.5s infinite';
        });
        
        rocket.addEventListener('mouseleave', function() {
            this.style.animation = 'bounce 2s infinite';
        });
    }
}