// Main JavaScript file for CampusConnect
document.addEventListener('DOMContentLoaded', function() {
    console.log('CampusConnect loaded successfully!');
    
    // Initialize all functionality
    initializeApp();
});

function initializeApp() {
    // Check if user has visited before
    if (!localStorage.getItem('firstVisit')) {
        localStorage.setItem('firstVisit', 'true');
        showWelcomeMessage();
    }
    
    // Add loading animation
    showLoadingAnimation();
    
    // Initialize any additional plugins or libraries
    initializePlugins();
    
    // Set up service worker for PWA functionality (in a real app)
    registerServiceWorker();
}

function showWelcomeMessage() {
    // Create a welcome message element
    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'welcome-message';
    welcomeMessage.innerHTML = `
        <div class="welcome-content">
            <h3>Welcome to CampusConnect! 🎓</h3>
            <p>Your campus marketplace is ready to explore.</p>
            <button class="btn-primary" id="closeWelcome">Let's Go!</button>
        </div>
    `;
    
    // Add styles for welcome message
    const style = document.createElement('style');
    style.textContent = `
        .welcome-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.5s ease;
        }
        
        .welcome-content {
            background: var(--bg-secondary);
            padding: 2rem;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            box-shadow: var(--shadow-hover);
            animation: zoomIn 0.5s ease;
        }
        
        .welcome-content h3 {
            margin-bottom: 1rem;
            color: var(--text-primary);
        }
        
        .welcome-content p {
            margin-bottom: 1.5rem;
            color: var(--text-secondary);
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(welcomeMessage);
    
    // Close welcome message
    document.getElementById('closeWelcome').addEventListener('click', function() {
        welcomeMessage.style.animation = 'fadeOut 0.5s ease forwards';
        setTimeout(() => {
            document.body.removeChild(welcomeMessage);
        }, 500);
    });
}

function showLoadingAnimation() {
    // Create loading animation
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Loading CampusConnect...</p>
    `;
    
    // Add styles for loading overlay
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-primary);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        }
        
        .loading-overlay p {
            margin-top: 1rem;
            color: var(--text-secondary);
        }
        
        @keyframes fadeOut {
            to { opacity: 0; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(loadingOverlay);
    
    // Remove loading overlay after a short delay
    setTimeout(() => {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(loadingOverlay);
        }, 500);
    }, 1500);
}

function initializePlugins() {
    // In a real app, this would initialize any third-party plugins
    // For example: analytics, chat widgets, etc.
    
    // Mock initialization
    console.log('Initializing plugins...');
    
    // Simulate plugin loading
    setTimeout(() => {
        console.log('All plugins loaded successfully!');
    }, 1000);
}

function registerServiceWorker() {
    // In a real PWA, this would register a service worker
    if ('serviceWorker' in navigator) {
        // navigator.serviceWorker.register('/sw.js')
        //   .then(registration => {
        //     console.log('SW registered: ', registration);
        //   })
        //   .catch(registrationError => {
        //     console.log('SW registration failed: ', registrationError);
        //   });
        console.log('Service Worker would be registered in a production environment.');
    }
}

// Utility functions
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

// Export functions for use in other modules (if needed)
window.CampusConnect = {
    utils: {
        debounce
    }
};