/* ============================================
   COLLEGE WEBSITE - Main JavaScript
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ----- Preloader -----
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hide');
            }, 500);
        });
        
        // Fallback: hide preloader after 3 seconds if load event doesn't fire
        setTimeout(function() {
            preloader.classList.add('hide');
        }, 3000);
    }

    // ----- Initialize Components -----
    initStickyNav();
    initDarkMode();
    initBackToTop();
    initScrollAnimations();
    initCounters();
    initFaqAccordion();
    initSmoothScroll();
    initGalleryFilter();
    initNewsletterForm();
    initNavbarCollapse();

    // ----- Sticky Navigation -----
    function initStickyNav() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        const heroSection = document.querySelector('.hero-section');
        const topBar = document.querySelector('.top-bar');
        let stickyOffset = 0;
        
        if (topBar) {
            stickyOffset = topBar.offsetHeight;
        }
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > stickyOffset + 50) {
                navbar.classList.add('sticky-scrolled');
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            } else {
                navbar.classList.remove('sticky-scrolled');
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // ----- Dark/Light Mode Toggle -----
    function initDarkMode() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;
        
        const themeIcon = themeToggle.querySelector('i');
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        }
        
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if (themeIcon) {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if (themeIcon) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
            }
        });
    }

    // ----- Back to Top Button -----
    function initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ----- Scroll Animations (Fade In) -----
    function initScrollAnimations() {
        const animElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-item');
        
        if (animElements.length === 0) return;
        
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible', 'revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    // ----- Animated Counters -----
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        if (counters.length === 0) return;
        
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const step = Math.ceil(target / (duration / 16));
                    let current = 0;
                    
                    const updateCounter = function() {
                        current += step;
                        if (current >= target) {
                            counter.textContent = target.toLocaleString();
                            observer.unobserve(counter);
                            return;
                        }
                        counter.textContent = current.toLocaleString();
                        requestAnimationFrame(updateCounter);
                    };
                    
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, observerOptions);
        
        counters.forEach(function(counter) {
            observer.observe(counter);
        });
    }

    // ----- FAQ Accordion -----
    function initFaqAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(function(item) {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all FAQ items
                faqItems.forEach(function(otherItem) {
                    otherItem.classList.remove('active');
                });
                
                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // ----- Smooth Scroll for Anchor Links -----
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    const headerOffset = 100;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ----- Gallery Filter -----
    function initGalleryFilter() {
        const filterButtons = document.querySelectorAll('.gallery-filter button');
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        if (filterButtons.length === 0) return;
        
        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                // Update active button
                filterButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                galleryItems.forEach(function(item) {
                    if (filter === 'all' || item.classList.contains(filter)) {
                        item.style.display = 'block';
                        setTimeout(function() {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 100);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(function() {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ----- Newsletter Form -----
    function initNewsletterForm() {
        const newsletterForms = document.querySelectorAll('.footer-newsletter form');
        
        newsletterForms.forEach(function(form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const input = this.querySelector('input[type="email"]');
                const email = input.value.trim();
                
                if (email && isValidEmail(email)) {
                    showToast('Successfully subscribed to our newsletter!', 'success');
                    input.value = '';
                } else {
                    showToast('Please enter a valid email address.', 'error');
                }
            });
        });
    }

    // ----- Navbar Auto-Close on Mobile -----
    function initNavbarCollapse() {
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        if (navbarCollapse) {
            navLinks.forEach(function(link) {
                link.addEventListener('click', function() {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse && window.innerWidth < 992) {
                        bsCollapse.hide();
                    }
                });
            });
        }
    }

    // ----- Utility: Email Validation -----
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // ----- Utility: Toast Notification -----
    function showToast(message, type) {
        // Remove existing toast container if any
        const existingContainer = document.querySelector('.toast-container');
        if (existingContainer) {
            existingContainer.remove();
        }
        
        // Create toast container
        const container = document.createElement('div');
        container.className = 'toast-container';
        container.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 99999;';
        
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            background: ${type === 'success' ? '#28a745' : '#dc3545'};
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: slideDown 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        const icon = document.createElement('i');
        icon.className = `fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`;
        toast.appendChild(icon);
        toast.appendChild(document.createTextNode(message));
        
        container.appendChild(toast);
        document.body.appendChild(container);
        
        // Auto remove after 3 seconds
        setTimeout(function() {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(function() {
                container.remove();
            }, 300);
        }, 3000);
    }

    // ----- Active Nav Link Highlighting -----
    function updateActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPath) {
                link.classList.add('active');
            }
        });
    }
    updateActiveNavLink();

    // ----- Search Functionality -----
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    if (searchInput && searchButton) {
        function performSearch() {
            const query = searchInput.value.trim().toLowerCase();
            if (query.length > 0) {
                showToast(`Searching for "${query}"...`, 'success');
            }
        }
        
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // ----- Navbar Background on Scroll (additional) -----
    function updateNavbarOnScroll() {
        const navbar = document.querySelector('.navbar');
        const topBar = document.querySelector('.top-bar');
        
        if (!navbar) return;
        
        let scrollThreshold = 80;
        if (topBar) {
            scrollThreshold += topBar.offsetHeight;
        }
        
        if (window.scrollY > scrollThreshold) {
            navbar.style.background = 'var(--white)';
            navbar.style.backdropFilter = 'none';
        } else {
            navbar.style.background = 'var(--white)';
        }
    }
    
    window.addEventListener('scroll', updateNavbarOnScroll);

    // ===== NEW ENHANCED ANIMATIONS =====

    // ----- Add Hover Animation Classes to Cards Dynamically -----
    function addCardAnimations() {
        document.querySelectorAll('.course-card').forEach(function(card) {
            card.classList.add('hover-lift');
        });
        
        document.querySelectorAll('.dept-card').forEach(function(card) {
            card.classList.add('hover-lift');
            const icon = card.querySelector('.dept-card-icon i');
            if (icon) {
                card.addEventListener('mouseenter', function() {
                    icon.classList.add('animate-swing');
                });
                card.addEventListener('mouseleave', function() {
                    icon.classList.remove('animate-swing');
                });
            }
        });
        
        document.querySelectorAll('.faculty-card').forEach(function(card) {
            card.classList.add('hover-lift');
        });
        
        document.querySelectorAll('.placement-card').forEach(function(card) {
            card.classList.add('hover-lift');
        });
        
        document.querySelectorAll('.testimonial-card').forEach(function(card) {
            card.classList.add('border-animate');
        });
        
        document.querySelectorAll('.event-card').forEach(function(card) {
            card.classList.add('hover-lift');
        });
        
        document.querySelectorAll('.contact-info-card').forEach(function(card) {
            card.classList.add('hover-lift');
        });
        
        document.querySelectorAll('.footer-social a, .top-social-links a').forEach(function(icon) {
            icon.classList.add('social-hover');
        });
    }
    addCardAnimations();

    // ----- Animated Counter Glow Effect -----
    function addCounterGlow() {
        const counters = document.querySelectorAll('.stat-item h3');
        counters.forEach(function(counter, index) {
            setTimeout(function() {
                counter.classList.add('counter-glow');
            }, index * 300 + 2000);
        });
    }
    setTimeout(addCounterGlow, 2500);

    // ----- Random Floating Particles on Stats Section -----
    function createParticles() {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;
        
        statsSection.classList.add('particles-bg');
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 8 + 4;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (Math.random() * 15 + 15) + 's';
            statsSection.appendChild(particle);
        }
    }
    createParticles();

    // ----- Hero Section Floating Shapes -----
    function createHeroShapes() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        for (let i = 0; i < 8; i++) {
            const shape = document.createElement('div');
            const size = Math.random() * 40 + 20;
            shape.style.cssText = `
                position: absolute;
                pointer-events: none;
                z-index: 1;
                opacity: 0.08;
                animation: float ${Math.random() * 5 + 5}s ease-in-out infinite;
                animation-delay: ${Math.random() * 3}s;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: var(--accent);
                left: ${Math.random() * 90 + '%'};
                top: ${Math.random() * 80 + '%'};
            `;
            heroSection.appendChild(shape);
        }
    }
    createHeroShapes();

    // ----- Newsletter Button Animation -----
    function enhanceNewsletter() {
        const subscribeBtns = document.querySelectorAll('.footer-newsletter .btn');
        subscribeBtns.forEach(function(btn) {
            btn.addEventListener('mouseenter', function() {
                const icon = this.querySelector('i');
                if (icon) icon.classList.add('animate-swing');
            });
            btn.addEventListener('mouseleave', function() {
                const icon = this.querySelector('i');
                if (icon) icon.classList.remove('animate-swing');
            });
        });
    }
    enhanceNewsletter();

    // ----- Page Banner Morphing Gradient -----
    function enhancePageBanners() {
        const banners = document.querySelectorAll('.page-banner');
        banners.forEach(function(banner) {
            banner.classList.add('morph-gradient');
        });
    }
    enhancePageBanners();

    // ----- Section Headers Glow Effect on Scroll -----
    function sectionHeaderAnimation() {
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(function(title) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const h2 = title.querySelector('h2');
                        if (h2) h2.classList.add('gradient-text');
                        observer.unobserve(title);
                    }
                });
            }, { threshold: 0.3 });
            observer.observe(title);
        });
    }
    sectionHeaderAnimation();

    // ----- Back to Top Button Heartbeat on Hover -----
    function enhanceBackToTop() {
        const backBtn = document.getElementById('backToTop');
        if (!backBtn) return;
        
        backBtn.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) icon.classList.add('animate-heartbeat');
        });
        backBtn.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) icon.classList.remove('animate-heartbeat');
        });
    }
    enhanceBackToTop();

    console.log('College Website initialized successfully with enhanced animations!');
});
