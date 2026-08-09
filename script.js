// Бургер-меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});

// МОДАЛЬНЫЕ ОКНА
const modalTriggers = document.querySelectorAll('[data-modal]');
const modals = document.querySelectorAll('.modal');
const body = document.body;

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        body.classList.add('modal-open');
    }
}

function closeAllModals() {
    modals.forEach(m => m.classList.remove('active'));
    body.classList.remove('modal-open');
}

modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const modalId = trigger.getAttribute('data-modal');
        openModal(modalId);
    });
});

modals.forEach(modal => {
    const overlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');
    if (overlay) overlay.addEventListener('click', closeAllModals);
    if (closeBtn) closeBtn.addEventListener('click', closeAllModals);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
});

document.querySelectorAll('.modal-cta').forEach(btn => {
    btn.addEventListener('click', () => {
        closeAllModals();
    });
});

// Аккордеон
const accordionToggles = document.querySelectorAll('.accordion-toggle');

accordionToggles.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const content = document.getElementById(targetId);
        const isOpen = content.classList.contains('open');

        document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
        document.querySelectorAll('.accordion-toggle').forEach(b => b.classList.remove('active'));

        if (!isOpen) {
            content.classList.add('open');
            btn.classList.add('active');
        }
    });
});

// Lightbox
const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox .close');

galleryImages.forEach((image) => {
    image.addEventListener('click', function () {
        lightboxImg.setAttribute('src', this.getAttribute('src'));
        lightbox.classList.add('active');
    });
});

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
}

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});