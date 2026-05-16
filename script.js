// Sticky Navbar
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Testimonial Slider
const testimonialContainer = document.getElementById('testimonialContainer');
const testimonials = document.querySelectorAll('.testimonial-item');
let currentSlide = 0;

function nextSlide() {
    currentSlide = (currentSlide + 1) % testimonials.length;
    updateSlider();
}

function updateSlider() {
    testimonialContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animations using Intersection Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes to sections
document.querySelectorAll('.package-card, .service-card, .section-title, .flight-table').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Update the observer callback to handle the animation properly
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            animationObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.package-card, .service-card, .section-title, .flight-table').forEach(el => {
    animationObserver.observe(el);
});

// Search Button Interaction
const searchBtn = document.querySelector('.search-btn-container .btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const toInput = document.querySelector('.search-item input[placeholder="Where to?"]').value;
        if (toInput) {
            alert(`Searching for trips to ${toInput}...`);
        } else {
            alert('Please enter a destination.');
        }
    });
}
