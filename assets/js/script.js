// Script JS

// Theme Button
const toggleBtn= document.getElementById('themeToggle');
if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });
}

// NavBar
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
mobileMenu.classList.toggle('hidden');
});

// Active menu
const links = document.querySelectorAll('.nav-links');

function activeLink(link) {
    links.forEach((link) =>
        link.classList.remove(
            'text-green-500',
            'border-b-2',
            'border-green-500',
            'font-semibold'
        )
    );
    link.classList.add(
        'text-green-500',
        'border-b-2',
        'border-green-500',
        'font-semibold'
    );
}

window.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.hash || '#beranda';
    const defaultLink = document.querySelector(`.nav-links[href="${currentPath}"]`);

    if (defaultLink) {
        activeLink(defaultLink);
    }
});

links.forEach(link => {
    link.addEventListener('click', () => activeLink(link))
})

// Hero Section Text
document.addEventListener("DOMContentLoaded", function() {
    new Typed("#typed-text", {
        strings: [
        "Kelompok Bermain Puri Bangsa merupakan salah satu lembaga yang melayani pendidikan anak usia dini jalur pendidikan non formal di bawah naungan Yayasan Pendidikan Puri Bangsa yang melayani pendidikan anak usia 2-4 tahun."
        ],
        typeSpeed: 20,
        backSpeed: 0,
        loop: false,
        showCursor: false
    });
});

// Slider Documentary
const slides = document.querySelectorAll(".slideshow img");
let current = 0;

function showSlide(index) {
    slides.forEach((img, i) => {
    img.classList.toggle("hidden", i !== index);
    });
}

document.getElementById("prevBtn").addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
});

document.getElementById("nextBtn").addEventListener("click", () => {
    current = (current + 1) % slides.length;
    showSlide(current);
});

setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
}, 5000);

showSlide(current);