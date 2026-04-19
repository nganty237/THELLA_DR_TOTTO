 const header = document.getElementById('header');
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('nav-links');
        const langEnBtn = document.getElementById('lang-en');
        const langFrBtn = document.getElementById('lang-fr');
        const sliderContainer = document.getElementById('slider-container');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const bookingForm = document.getElementById('booking-form');
        
        // Current language
        let currentLang = 'en';
        
        // Navigation scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Mobile navigation toggle
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Image Slider
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;
        
        // Function to update slider position
        function updateSlider() {
            sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        
        // Next slide
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        });
        
        // Previous slide
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        });
        
        // Auto-slide every 5 seconds
        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }, 5000);
        
        // Language Switching
        function switchLanguage(lang) {
            currentLang = lang;
            
            // Update language buttons
            if (lang === 'en') {
                langEnBtn.classList.add('active');
                langFrBtn.classList.remove('active');
            } else {
                langFrBtn.classList.add('active');
                langEnBtn.classList.remove('active');
            }
            
            // Update all elements with data-lang attributes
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
            
            // Update select options
            document.querySelectorAll('option[data-lang-en]').forEach(option => {
                if (lang === 'en') {
                    option.textContent = option.getAttribute('data-lang-en');
                } else {
                    option.textContent = option.getAttribute('data-lang-fr');
                }
            });
        }
        
        // Language button events
        langEnBtn.addEventListener('click', () => switchLanguage('en'));
        langFrBtn.addEventListener('click', () => switchLanguage('fr'));
        
        // Form submission
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const eventType = document.getElementById('event-type').value;
            
            // Show success message
            alert(currentLang === 'en' 
                ? `Thank you ${name}! Your booking request for a ${eventType} has been received. We'll contact you at ${email} shortly.` 
                : `Merci ${name}! Votre demande de réservation pour un ${eventType} a été reçue. Nous vous contacterons à ${email} sous peu.`);
            
            // Reset form
            bookingForm.reset();
            
            // Reset the select options to correct language
            const select = document.getElementById('event-type');
            select.options[0].textContent = currentLang === 'en' ? 'Select an option' : 'Sélectionnez une option';
        });
        
        // Smooth scrolling for anchor links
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
        
        // Initialize the page with English language
        document.addEventListener('DOMContentLoaded', () => {
            switchLanguage('en');
        });