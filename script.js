let currentSlide = 1;
const totalSlides = 15;

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
    createDots();
    updateSlide();
    updateProgress();
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            changeSlide(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            changeSlide(-1);
        }
    });
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left (next slide)
                changeSlide(1);
            } else {
                // Swipe right (previous slide)
                changeSlide(-1);
            }
        }
    }
});

function changeSlide(direction) {
    const newSlide = currentSlide + direction;
    
    if (newSlide < 1) {
        currentSlide = totalSlides;
    } else if (newSlide > totalSlides) {
        currentSlide = 1;
    } else {
        currentSlide = newSlide;
    }
    
    updateSlide();
    updateProgress();
    updateDots();
}

function goToSlide(slideNumber) {
    if (slideNumber >= 1 && slideNumber <= totalSlides) {
        currentSlide = slideNumber;
        updateSlide();
        updateProgress();
        updateDots();
    }
}

function createDots() {
    const dotsContainer = document.getElementById('dots-container');
    dotsContainer.innerHTML = '';
    
    for (let i = 1; i <= totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.setAttribute('data-slide', i);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        const slideNumber = index + 1;
        if (slideNumber === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function updateSlide() {
    const slides = document.querySelectorAll('.slide');
    
    slides.forEach((slide, index) => {
        const slideNumber = index + 1;
        slide.classList.remove('active', 'prev');
        
        if (slideNumber === currentSlide) {
            slide.classList.add('active');
        } else if (slideNumber < currentSlide) {
            slide.classList.add('prev');
        }
    });
    
    document.getElementById('current-slide').textContent = currentSlide;
    updateDots();
}

function updateProgress() {
    const progress = (currentSlide / totalSlides) * 100;
    document.getElementById('progress').style.width = progress + '%';
}

// Smooth animations on slide change
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0s';
        }
    });
}, observerOptions);

document.querySelectorAll('.slide').forEach(slide => {
    observer.observe(slide);
});

