// Cursor Effects for CampusConnect
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.querySelector('.cursor-effect');
    
    // Create cursor effect only if cursor element exists
    if (cursor) {
        // Move cursor with mouse
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        // Add active class when mouse is down
        document.addEventListener('mousedown', () => {
            cursor.classList.add('active');
        });
        
        document.addEventListener('mouseup', () => {
            cursor.classList.remove('active');
        });
        
        // Add hover effects for interactive elements
        const interactiveElements = document.querySelectorAll(
            'a, button, .category-card, .listing-card, .poll-card, .confession-card, input, textarea'
        );
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
            });
        });
    }
    
    // Create floating particles in background
    createFloatingParticles();
});

function createFloatingParticles() {
    const floatingShapes = document.querySelector('.floating-shapes');
    if (!floatingShapes) return;
    
    // Add some additional floating elements for more dynamism
    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        shape.classList.add('floating-particle');
        
        // Random properties
        const size = Math.random() * 60 + 20;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const animationDuration = Math.random() * 30 + 20;
        const animationDelay = Math.random() * 10;
        
        shape.style.width = size + 'px';
        shape.style.height = size + 'px';
        shape.style.left = posX + '%';
        shape.style.top = posY + '%';
        shape.style.animationDuration = animationDuration + 's';
        shape.style.animationDelay = animationDelay + 's';
        
        // Random shape type
        const shapeType = Math.floor(Math.random() * 3);
        switch(shapeType) {
            case 0:
                shape.style.borderRadius = '50%';
                shape.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)';
                break;
            case 1:
                shape.style.borderRadius = '10%';
                shape.style.background = 'linear-gradient(45deg, rgba(139, 92, 246, 0.1) 0%, transparent 70%)';
                break;
            case 2:
                shape.style.borderRadius = '30%';
                shape.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, transparent 70%)';
                break;
        }
        
        floatingShapes.appendChild(shape);
    }
    
    // Add CSS for floating particles
    const style = document.createElement('style');
    style.textContent = `
        .floating-particle {
            position: absolute;
            animation: float-particle infinite ease-in-out;
            opacity: 0.3;
        }
        
        @keyframes float-particle {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg);
            }
            25% {
                transform: translate(10px, -15px) rotate(90deg);
            }
            50% {
                transform: translate(-5px, 10px) rotate(180deg);
            }
            75% {
                transform: translate(-10px, -5px) rotate(270deg);
            }
        }
    `;
    
    document.head.appendChild(style);
}