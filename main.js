/* ===============================
   Mobile Menu Toggle
================================ */
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu on link click
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});


/* ===============================
   Smooth Scrolling
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


/* ===============================
   Contact Form Validation
================================ */
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, errorEl) {
    errorEl.style.display = 'block';
    input.style.borderColor = '#e74c3c';
}

function hideError(input, errorEl) {
    errorEl.style.display = 'none';
    input.style.borderColor = '#e0e0e0';
}

// Live validation (UX improvement)
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) {
        hideError(nameInput, nameError);
    }
});

emailInput.addEventListener('input', () => {
    if (validateEmail(emailInput.value.trim())) {
        hideError(emailInput, emailError);
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.value.trim()) {
        hideError(messageInput, messageError);
    }
});

// Submit handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Name check
    if (!nameInput.value.trim()) {
        showError(nameInput, nameError);
        isValid = false;
    }

    // Email check
    if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, emailError);
        isValid = false;
    }

    // Message check
    if (!messageInput.value.trim()) {
        showError(messageInput, messageError);
        isValid = false;
    }

    // Stop if invalid ❌
    if (!isValid) return;

    // All valid ✅
    const submitBtn = contactForm.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    setTimeout(() => {
        successMessage.style.display = 'block';

        contactForm.reset(); // ✅ reset ONLY when valid

        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';

        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 4000);
    }, 800);
});
