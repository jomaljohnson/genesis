// Smooth Scroll
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.getElementById("nav-menu");
    // Only toggle if the screen is mobile size
    if (window.innerWidth <= 768) {
        nav.classList.toggle("active");
    }
}

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Gallery Loader
const galleryContainer = document.getElementById('image-gallery');

if (galleryContainer) {
    // Generate array img1.jpg to img25.jpg
    const imageFiles = Array.from({ length: 25 }, (_, i) => `img${i + 1}.jpg`);

    imageFiles.forEach(file => {
        const img = document.createElement('img');
        img.src = `images/${file}`;
        img.alt = "Genesis Luxury Project";
        img.classList.add('gallery-item', 'reveal');
        galleryContainer.appendChild(img);
        observer.observe(img);
    });
}