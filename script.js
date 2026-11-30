const serviceCards = document.querySelectorAll('.service-card');
const timeSlots = document.querySelectorAll('.slot');
const selectedNameEl = document.getElementById('selected-name');
const tgBookBtn = document.getElementById('tg-book-btn');

let currentService = 'Signature Haircut';
let currentPrice = '650 Kč';
let currentTime = 'Today, 18:00';

function updateBooking() {
    selectedNameEl.textContent = `${currentService} (${currentPrice})`;
    const text = `Hi! I want to book ${currentService} (${currentPrice}) for ${currentTime}`;
    tgBookBtn.href = `https://t.me{encodeURIComponent(text)}`;
}

serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        serviceCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        currentService = card.dataset.service;
        currentPrice = card.dataset.price;
        updateBooking();
    });
});

timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
        timeSlots.forEach(s => s.classList.remove('active'));
        slot.classList.add('active');
        currentTime = slot.dataset.time;
        updateBooking();
    });
});
// Мягкий блик за курсором
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Плавное проявление секций при прокрутке
const sections = document.querySelectorAll('.section, .booking-box, .stats-grid');
sections.forEach(sec => sec.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

sections.forEach(sec => observer.observe(sec));