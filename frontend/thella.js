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

// Change l'apparence du header au scroll pour assurer que le menu reste visible et lisible 
// même lorsque l'utilisateur parcourt des sections aux fonds clairs.
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Bascule l'affichage du menu mobile pour offrir une navigation ergonomique sur smartphone 
// tout en économisant de l'espace vertical.
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Ferme automatiquement le menu après un clic sur un lien pour fluidifier la navigation 
// et rediriger l'utilisateur vers la section choisie sans obstruction.
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Met à jour la position du conteneur de slides par translation horizontale 
// pour créer un effet de transition fluide entre les photos de la galerie.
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

// Automatise le défilement pour dynamiser la présentation visuelle du ministère 
// sans nécessiter une action constante de la part de l'utilisateur.
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}, 5000);

// Permet aux utilisateurs internationaux de choisir leur langue préférée 
// en mettant à jour dynamiquement le contenu via les attributs data-lang.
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

// ==========================================
// CONNEXION AU BACKEND - Formulaire de Réservation
// ==========================================

// Point d'accès centralisé pour faciliter la maintenance et le changement d'environnement (dev/prod).
const API_URL = 'http://localhost:5000/api';

// Fournit un retour visuel immédiat à l'utilisateur pour confirmer l'envoi 
// ou signaler une erreur sans interrompre la navigation.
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

// Gère la soumission asynchrone pour éviter le rechargement de la page 
// et améliorer l'expérience utilisateur (UX) lors de l'envoi de données.
bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name       = document.getElementById('name').value.trim();
    const email      = document.getElementById('email').value.trim();
    const phone      = document.getElementById('phone').value.trim();
    const event_type = document.getElementById('event-type').value;
    const message    = document.getElementById('message').value.trim();

    // Désactive le bouton pour éviter les doubles soumissions accidentelles 
    // qui pourraient créer des doublons dans la base de données.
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

// Assure une transition douce vers les différentes sections de la page 
// au lieu d'un saut brusque, améliorant ainsi le confort visuel.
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