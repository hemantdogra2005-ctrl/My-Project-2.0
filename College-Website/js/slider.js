/* ============================================
   COLLEGE WEBSITE - Hero Image Slider
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initHeroSlider();
});

function initHeroSlider() {
    const slider = document.querySelector('.hero-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    
    let currentSlide = 0;
    let slideInterval;
    const autoPlayDelay = 5000; // 5 seconds

    // ----- Show Slide -----
    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(function(slide) {
            slide.classList.remove('active');
        });
        dots.forEach(function(dot) {
            dot.classList.remove('active');
        });

        // Handle index wrapping
        if (index < 0) {
            currentSlide = slides.length - 1;
        } else if (index >= slides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }

        // Add active class to current slide and dot
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }

    // ----- Next Slide -----
    function nextSlide() {
        showSlide(currentSlide + 1);
        resetAutoPlay();
    }

    // ----- Prev Slide -----
    function prevSlide() {
        showSlide(currentSlide - 1);
        resetAutoPlay();
    }

    // ----- Auto Play -----
    function startAutoPlay() {
        slideInterval = setInterval(function() {
            nextSlide();
        }, autoPlayDelay);
    }

    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // ----- Event Listeners -----
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Dot navigation
    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            showSlide(index);
            resetAutoPlay();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });

    // Touch / Swipe support for slider
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left
            } else {
                prevSlide(); // Swipe right
            }
        }
    }

    // Pause auto-play on hover
    slider.addEventListener('mouseenter', function() {
        stopAutoPlay();
    });

    slider.addEventListener('mouseleave', function() {
        startAutoPlay();
    });

    // Initialize first slide
    if (slides.length > 0) {
        showSlide(0);
        startAutoPlay();
    }

    // ----- Set Background Images from data attribute -----
    slides.forEach(function(slide) {
        const bg = slide.getAttribute('data-bg');
        if (bg) {
            slide.style.backgroundImage = `url(${bg})`;
        }
    });

    console.log('Hero Slider initialized with ' + slides.length + ' slides');
}

