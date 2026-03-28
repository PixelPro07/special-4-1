// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    createSparkles();
    setupScrollAnimations();
    setupTypingAnimation();
});

// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    
    // Create multiple hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createHeart(heartsContainer, heartSymbols);
        }, i * 800);
    }
    
    // Continue creating hearts periodically
    setInterval(() => {
        createHeart(heartsContainer, heartSymbols);
    }, 3000);
}

function createHeart(container, symbols) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    
    // Random horizontal position
    heart.style.left = Math.random() * 100 + '%';
    
    // Random animation duration and delay
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    // Random size
    const size = Math.random() * 15 + 15;
    heart.style.fontSize = size + 'px';
    
    container.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create sparkles for birthday wish section
function createSparkles() {
    const sparklesContainer = document.querySelector('.sparkles-container');
    if (!sparklesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        createSparkle(sparklesContainer);
    }
    
    // Continue creating sparkles
    setInterval(() => {
        createSparkle(sparklesContainer);
    }, 2000);
}

function createSparkle(container) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    
    // Random position
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    
    // Random animation delay
    sparkle.style.animationDelay = Math.random() * 3 + 's';
    
    container.appendChild(sparkle);
    
    // Remove sparkle after animation
    setTimeout(() => {
        sparkle.remove();
    }, 5000);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Trigger section animation
        setTimeout(() => {
            section.classList.add('active');
        }, 100);
    }
}

// Setup scroll animations for sections
function setupScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Special handling for typing animation
                if (entry.target.id === 'message-section') {
                    startTypingAnimation();
                }
                
                // Special handling for sparkles
                if (entry.target.id === 'wish-section') {
                    createSparkles();
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Typing animation setup
function setupTypingAnimation() {
    const typingElement = document.getElementById('typing-message');
    if (typingElement) {
        // Store original text
        typingElement.dataset.originalText = typingElement.innerHTML;
        // Reset for animation
        typingElement.innerHTML = '';
        typingElement.style.width = '0';
    }
}

function startTypingAnimation() {
    const typingElement = document.getElementById('typing-message');
    if (!typingElement || typingElement.dataset.typed === 'true') return;
    
    typingElement.dataset.typed = 'true';
    const originalText = typingElement.dataset.originalText;
    
    // Convert HTML to plain text for typing effect
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = originalText;
    const plainText = tempDiv.textContent || tempDiv.innerText || '';
    
    let charIndex = 0;
    typingElement.textContent = '';
    
    function typeChar() {
        if (charIndex < plainText.length) {
            typingElement.textContent += plainText.charAt(charIndex);
            charIndex++;
            setTimeout(typeChar, 50);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                typingElement.style.borderRight = 'none';
            }, 1000);
        }
    }
    
    typeChar();
}

// Reveal final message
function revealFinalMessage() {
    const finalMessage = document.getElementById('final-message');
    const finalBtn = document.querySelector('.final-btn');
    
    if (finalMessage) {
        finalMessage.classList.add('show');
        
        // Hide button after click
        if (finalBtn) {
            finalBtn.style.opacity = '0';
            finalBtn.style.transform = 'scale(0.8)';
            setTimeout(() => {
                finalBtn.style.display = 'none';
            }, 300);
        }
        
        // Create celebration effect
        createCelebrationHearts();
    }
}

// Create celebration hearts for final message
function createCelebrationHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '🎉', '🎊', '💐'];
    
    // Create burst of hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = (Math.random() * 80 + 10) + '%';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, i * 100);
    }
}

// Add touch feedback for mobile
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
});

// Prevent zoom on double tap for mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Add parallax effect on scroll (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hearts = document.querySelectorAll('.heart');
    
    hearts.forEach((heart, index) => {
        const speed = 0.5 + (index * 0.1);
        heart.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowDown' || event.key === ' ') {
        event.preventDefault();
        const currentSection = document.querySelector('.section.active');
        const nextSection = currentSection ? currentSection.nextElementSibling : null;
        
        if (nextSection && nextSection.classList.contains('section')) {
            scrollToSection(nextSection.id);
        }
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        const currentSection = document.querySelector('.section.active');
        const prevSection = currentSection ? currentSection.previousElementSibling : null;
        
        if (prevSection && prevSection.classList.contains('section')) {
            scrollToSection(prevSection.id);
        }
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});