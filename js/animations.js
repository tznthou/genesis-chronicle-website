// Genesis Chronicle - Advanced Animations

// Text Typing Effect
class TypeWriter {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.currentIndex = 0;
    }

    type() {
        if (this.currentIndex < this.text.length) {
            this.element.textContent += this.text.charAt(this.currentIndex);
            this.currentIndex++;
            setTimeout(() => this.type(), this.speed);
        }
    }

    start() {
        this.element.textContent = '';
        this.type();
    }
}

// Scroll-based Animation Controller
class ScrollAnimationController {
    constructor() {
        this.sections = document.querySelectorAll('[data-scroll-section]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.setupObserver();
        } else {
            // Fallback for older browsers
            this.animateAll();
        }
    }

    setupObserver() {
        const options = {
            threshold: 0.2,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateSection(entry.target);
                }
            });
        }, options);

        this.sections.forEach(section => observer.observe(section));
    }

    animateSection(section) {
        const elements = section.querySelectorAll('[data-animate-delay]');

        elements.forEach((el, index) => {
            const delay = el.dataset.animateDelay || index * 100;
            setTimeout(() => {
                el.classList.add('animate-in');
            }, delay);
        });

        section.classList.add('section-visible');
    }

    animateAll() {
        this.sections.forEach(section => this.animateSection(section));
    }
}

// Card Hover 3D Effect
class Card3DEffect {
    constructor(card) {
        this.card = card;
        this.init();
    }

    init() {
        this.card.addEventListener('mousemove', (e) => {
            const rect = this.card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        this.card.addEventListener('mouseleave', () => {
            this.card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    }
}

// SVG Path Animation
class SVGPathAnimation {
    constructor(svg) {
        this.svg = svg;
        this.paths = svg.querySelectorAll('path, line, circle, rect');
        this.init();
    }

    init() {
        this.paths.forEach((path, index) => {
            const length = path.getTotalLength ? path.getTotalLength() : 0;

            if (length > 0) {
                path.style.strokeDasharray = length;
                path.style.strokeDashoffset = length;

                // Animate when visible
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            setTimeout(() => {
                                path.style.transition = 'stroke-dashoffset 1.5s ease-in-out';
                                path.style.strokeDashoffset = '0';
                            }, index * 200);
                        }
                    });
                }, { threshold: 0.5 });

                observer.observe(this.svg);
            }
        });
    }
}

// Parallax Scroll Effect
class ParallaxScroll {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        this.init();
    }

    init() {
        if (this.elements.length === 0) return;

        window.addEventListener('scroll', () => {
            this.update();
        });

        this.update();
    }

    update() {
        const scrolled = window.pageYOffset;

        this.elements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
}

// Cursor Follow Effect (Subtle)
class CursorEffect {
    constructor() {
        this.cursor = null;
        this.createCursor();
        this.init();
    }

    createCursor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: rgba(212, 165, 116, 0.3);
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease, opacity 0.2s ease;
            opacity: 0;
        `;
        document.body.appendChild(this.cursor);
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX - 10 + 'px';
            this.cursor.style.top = e.clientY - 10 + 'px';
            this.cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
        });

        // Enlarge on hover over links/buttons
        const interactiveElements = document.querySelectorAll('a, button, [role="button"]');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
            });
        });
    }
}

// Number Counter Animation
class NumberCounter {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.current = 0;
    }

    animate() {
        const increment = this.target / (this.duration / 16);
        const timer = setInterval(() => {
            this.current += increment;
            if (this.current >= this.target) {
                this.current = this.target;
                clearInterval(timer);
            }
            this.element.textContent = Math.floor(this.current).toLocaleString();
        }, 16);
    }
}

// Initialize all animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Scroll Animation Controller
    new ScrollAnimationController();

    // Initialize Parallax
    new ParallaxScroll();

    // Initialize 3D Card Effects
    document.querySelectorAll('[data-card-3d]').forEach(card => {
        new Card3DEffect(card);
    });

    // Initialize SVG Animations
    document.querySelectorAll('svg[data-animate-svg]').forEach(svg => {
        new SVGPathAnimation(svg);
    });

    // Initialize Cursor Effect (only on desktop)
    if (window.innerWidth > 1024) {
        // Uncomment if you want custom cursor
        // new CursorEffect();
    }

    // Initialize Number Counters
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const counter = new NumberCounter(el, target);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counter.animate();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(el);
    });
});

// Smooth reveal on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
