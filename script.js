// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Magnetic cursor effect handled per element
    // Add loading animation to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Create intersection observer for animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animateElements = document.querySelectorAll('.profile-section, .link-item');
    animateElements.forEach(el => {
        // Set initial state for animation
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        observer.observe(el);
    });

    // Add click tracking for analytics (optional)
    const linkItems = document.querySelectorAll('.link-item');
    linkItems.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            // Add a small vibration effect on mobile devices
            if ('vibrate' in navigator) {
                navigator.vibrate(50);
            }

            // Log click for analytics (if needed)
            console.log(`Link clicked: ${this.querySelector('.link-title').textContent}`);
        });

        // Add keyboard navigation support
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add smooth scroll behavior for any internal links (if added later)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add subtle parallax effect to avatar
    const avatar = document.querySelector('.avatar-placeholder');
    if (avatar) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            avatar.style.transform = `translateY(${parallax}px)`;
        });
    }

    // Enhanced ripple effect with improved animation
    linkItems.forEach((link, index) => {
        // Magnetic hover effect
        link.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) / rect.width;
            const deltaY = (e.clientY - centerY) / rect.height;
            
            this.style.setProperty('--mouse-x', deltaX);
            this.style.setProperty('--mouse-y', deltaY);
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.setProperty('--mouse-x', 0);
            this.style.setProperty('--mouse-y', 0);
        });
        
        // Enhanced ripple effect
        link.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 2;
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            // Add staggered animation delay
            ripple.style.animationDelay = (index * 0.05) + 's';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 800);
        });
    });

    // Performance optimization: Reduce animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduce-motion');
    }

    // Enhanced copy functionality with better feedback
    const username = document.querySelector('.username');
    if (username) {
        // Add data attribute for glitch effect
        username.setAttribute('data-text', 'bozoeggs');
        
        username.addEventListener('dblclick', function() {
            navigator.clipboard.writeText('bozoeggs').then(() => {
                // Create enhanced notification with animation
                const notification = document.createElement('div');
                notification.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                        </svg>
                        Username copied!
                    </div>
                `;
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    left: 50%;
                    transform: translateX(-50%) translateY(-20px);
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.95), rgba(118, 75, 162, 0.95));
                    color: white;
                    padding: 12px 20px;
                    border-radius: 12px;
                    font-size: 14px;
                    font-weight: 500;
                    z-index: 1000;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                    backdrop-filter: blur(10px);
                    animation: slideInBounce 2.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
                `;
                
                document.body.appendChild(notification);
                setTimeout(() => notification.remove(), 2500);
            });
        });
    }
    
    // Add cursor trail effect
    const trail = [];
    const trailLength = 6;
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            width: ${8 - i}px;
            height: ${8 - i}px;
            background: rgba(102, 126, 234, ${0.8 - i * 0.15});
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    document.addEventListener('mousemove', (e) => {
        trail.forEach((dot, index) => {
            setTimeout(() => {
                dot.style.left = e.clientX - dot.offsetWidth / 2 + 'px';
                dot.style.top = e.clientY - dot.offsetHeight / 2 + 'px';
            }, index * 50);
        });
    });
});

// Enhanced CSS for improved effects
const enhancedStyle = document.createElement('style');
enhancedStyle.textContent = `
    .link-item {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 70%, transparent 100%);
        transform: scale(0);
        animation: enhanced-ripple 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: none;
    }
    
    @keyframes enhanced-ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        50% {
            transform: scale(2);
            opacity: 0.7;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes slideInBounce {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(-30px) scale(0.8);
        }
        20% {
            opacity: 1;
            transform: translateX(-50%) translateY(5px) scale(1.05);
        }
        40% {
            transform: translateX(-50%) translateY(0) scale(1);
        }
        80% {
            opacity: 1;
            transform: translateX(-50%) translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px) scale(0.9);
        }
    }
    
    .reduce-motion * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    .reduce-motion .trail {
        display: none !important;
    }
`;

document.head.appendChild(enhancedStyle);
