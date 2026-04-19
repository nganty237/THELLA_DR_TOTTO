const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const langEnBtn = document.getElementById('lang-en');
const langFrBtn = document.getElementById('lang-fr');
const sliderContainer = document.getElementById('slider-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const bookingForm = document.getElementById('booking-form');

let currentLang = 'en';

// Change l'apparence du header au scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Bascule l'affichage du menu mobile
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Ferme le menu mobile après un clic
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ==========================================
// SYSTÈME DE PRÉ-ÉCOUTE AUDIO (Play Preview)
// ==========================================

// Une seule instance audio pour garantir qu'un seul son joue à la fois (meilleure UX).
let currentAudio = new Audio();
let currentlyPlayingCard = null;

document.querySelectorAll('.music-card').forEach(card => {
    const playOverlay = card.querySelector('.play-overlay');
    const audioUrl = card.getAttribute('data-audio');
    const playIcon = playOverlay.querySelector('i');

    playOverlay.addEventListener('click', (e) => {
        // Empêche le lien "Listen Now" de s'ouvrir si on clique sur l'overlay
        e.preventDefault();
        e.stopPropagation();

        // Si on clique sur la chanson déjà en cours de lecture : on met en PAUSE
        if (currentlyPlayingCard === card) {
            if (currentAudio.paused) {
                currentAudio.play();
                card.classList.add('playing');
                playIcon.classList.replace('fa-play', 'fa-pause');
            } else {
                currentAudio.pause();
                card.classList.remove('playing');
                playIcon.classList.replace('fa-pause', 'fa-play');
            }
        } else {
            // Si on clique sur une NOUVELLE chanson :
            
            // 1. Arrêter la précédente si elle existe
            if (currentlyPlayingCard) {
                currentlyPlayingCard.classList.remove('playing');
                currentlyPlayingCard.querySelector('.play-overlay i').classList.replace('fa-pause', 'fa-play');
            }

            // 2. Charger et jouer la nouvelle
            currentAudio.src = audioUrl;
            currentAudio.play();
            
            // 3. Mettre à jour l'état visuel
            card.classList.add('playing');
            playIcon.classList.replace('fa-play', 'fa-pause');
            currentlyPlayingCard = card;
        }
    });
});

// Réinitialise l'icône quand la musique se termine naturellement
currentAudio.addEventListener('ended', () => {
    if (currentlyPlayingCard) {
        currentlyPlayingCard.classList.remove('playing');
        currentlyPlayingCard.querySelector('.play-overlay i').classList.replace('fa-pause', 'fa-play');
        currentlyPlayingCard = null;
    }
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function updateSlider() {
    sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
}

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
});

setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}, 5000);

function switchLanguage(lang) {
    currentLang = lang;
    
    if (lang === 'en') {
        langEnBtn.classList.add('active');
        langFrBtn.classList.remove('active');
    } else {
        langFrBtn.classList.add('active');
        langEnBtn.classList.remove('active');
    }
    
    document.querySelectorAll('[data-lang-en]').forEach(element => {
        if (lang === 'en') {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = element.getAttribute('data-lang-en');
            } else {
                element.textContent = element.getAttribute('data-lang-en');
            }
        } else {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = element.getAttribute('data-lang-fr');
            } else {
                element.textContent = element.getAttribute('data-lang-fr');
            }
        }
    });
    
    document.querySelectorAll('option[data-lang-en]').forEach(option => {
        if (lang === 'en') {
            option.textContent = option.getAttribute('data-lang-en');
        } else {
            option.textContent = option.getAttribute('data-lang-fr');
        }
    });
}

langEnBtn.addEventListener('click', () => switchLanguage('en'));
langFrBtn.addEventListener('click', () => switchLanguage('fr'));

const API_URL = 'http://localhost:5000/api';

function showNotification(message, type = 'success') {
    const existing = document.getElementById('booking-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.id = 'booking-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        font-weight: 500;
        max-width: 380px;
        z-index: 9999;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        background: ${type === 'success' ? 'linear-gradient(135deg, #2d6a4f, #40916c)' : 'linear-gradient(135deg, #c0392b, #e74c3c)'};
        animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `
        <span style="margin-right:8px">${type === 'success' ? '✅' : '❌'}</span>
        ${message}
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name       = document.getElementById('name').value.trim();
    const email      = document.getElementById('email').value.trim();
    const phone      = document.getElementById('phone').value.trim();
    const event_type = document.getElementById('event-type').value;
    const message    = document.getElementById('message').value.trim();

    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = currentLang === 'en' ? 'Sending...' : 'Envoi en cours...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, event_type, message }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
            showNotification(
                currentLang === 'en'
                    ? `Thank you ${name}! Your booking request has been received. We'll contact you at ${email} shortly.`
                    : `Merci ${name}! Votre demande de réservation a bien été reçue. Nous vous contacterons à ${email} sous peu.`,
                'success'
            );
            bookingForm.reset();
            const select = document.getElementById('event-type');
            select.options[0].textContent = currentLang === 'en' ? 'Select an option' : 'Sélectionnez une option';
        } else {
            showNotification(data.message || (currentLang === 'en' ? 'An error occurred.' : 'Une erreur est survenue.'), 'error');
        }
    } catch (error) {
        console.error('Erreur réseau:', error);
        showNotification(
            currentLang === 'en'
                ? 'Unable to reach the server. Please try again later.'
                : 'Impossible de contacter le serveur. Veuillez réessayer plus tard.',
            'error'
        );
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    switchLanguage('en');
});