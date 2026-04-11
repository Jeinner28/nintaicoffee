// Selección de elementos
const slider = document.getElementById('slider');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;
const totalSlides = dots.length; // 5 imágenes

// Función para cambiar de slide
function changeSlide(index) {
    // Evitar desbordamientos
    if (index >= totalSlides) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = totalSlides - 1;
    } else {
        currentIndex = index;
    }

    // Mover el slider en el eje X (cada slide ocupa 20% del contenedor del 500%)
    slider.style.transform = `translateX(-${currentIndex * (100 / totalSlides)}%)`;

    // Actualizar los puntos (dots)
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}

// Función para saltar a un slide específico haciendo clic en los puntos
function currentSlide(index) {
    changeSlide(index);
    resetTimer(); // Reiniciamos el temporizador si el usuario hace clic manualmente
}

// Función que avanza automáticamente
function autoSlide() {
    changeSlide(currentIndex + 1);
}

// Temporizador configurado a 5 segundos (5000 ms)
let slideInterval = setInterval(autoSlide, 5000);

// Reiniciar temporizador (para que no cambie inmediatamente después de un clic manual)
function resetTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(autoSlide, 5000);
}









// --- Lógica del Menú Móvil ---
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const menuIcon = mobileMenu.querySelector('i');

// Función reutilizable para cerrar el menú
function closeMenu() {
    navLinks.classList.remove('active');
    menuIcon.classList.remove('fa-times');
    menuIcon.classList.add('fa-bars');
}

// Abrir/Cerrar menú al hacer clic en el botón hamburguesa
mobileMenu.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que el clic llegue al 'window' inmediatamente
    navLinks.classList.toggle('active');
    
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.replace('fa-bars', 'fa-times');
    } else {
        menuIcon.classList.replace('fa-times', 'fa-bars');
    }
});

// Cerrar el menú al hacer clic en cualquier enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// CERRAR AL HACER CLIC FUERA
window.addEventListener('click', (e) => {
    // Si el menú está abierto y el clic no fue dentro del menú ni en el botón toggle
    if (navLinks.classList.contains('active')) {
        if (!navLinks.contains(e.target) && !mobileMenu.contains(e.target)) {
            closeMenu();
        }
    }
});