// Mobile menu toggle functionality
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Clear error messages
function clearError(errorElement) {
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

// Show error message
function showError(errorElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Validate name
function validateName() {
    const name = nameInput.value.trim();
    if (name === '') {
        showError(nameError, 'Name is required');
        nameInput.classList.add('error');
        return false;
    }
    clearError(nameError);
    nameInput.classList.remove('error');
    return true;
}

// Validate email
function validateEmail() {
    const email = emailInput.value.trim();
    if (email === '') {
        showError(emailError, 'Email is required');
        emailInput.classList.add('error');
        return false;
    }
    if (!emailRegex.test(email)) {
        showError(emailError, 'Please enter a valid email address');
        emailInput.classList.add('error');
        return false;
    }
    clearError(emailError);
    emailInput.classList.remove('error');
    return true;
}

// Validate message
function validateMessage() {
    const message = messageInput.value.trim();
    if (message === '') {
        showError(messageError, 'Message is required');
        messageInput.classList.add('error');
        return false;
    }
    clearError(messageError);
    messageInput.classList.remove('error');
    return true;
}

// Real-time validation on input
if (nameInput) {
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') {
            clearError(nameError);
            nameInput.classList.remove('error');
        }
    });
}

if (emailInput) {
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() !== '' && emailRegex.test(emailInput.value.trim())) {
            clearError(emailError);
            emailInput.classList.remove('error');
        }
    });
}

if (messageInput) {
    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') {
            clearError(messageError);
            messageInput.classList.remove('error');
        }
    });
}

// Form submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        // If all validations pass
        if (isNameValid && isEmailValid && isMessageValid) {
            // Show success alert
            alert('Thank you! Your message has been sent successfully.');
            
            // Reset form
            contactForm.reset();
            
            // Clear all error messages
            clearError(nameError);
            clearError(emailError);
            clearError(messageError);
            
            // Remove error classes
            nameInput.classList.remove('error');
            emailInput.classList.remove('error');
            messageInput.classList.remove('error');
        }
    });
}

