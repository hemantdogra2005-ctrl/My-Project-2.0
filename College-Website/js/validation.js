/* ============================================
   COLLEGE WEBSITE - Form Validation
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initAdmissionForm();
    initLoginForm();
    initRegisterForm();
});

// ============================================
// Contact Form Validation
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const fields = {
        name: { element: document.getElementById('contactName'), error: 'Please enter your full name' },
        email: { element: document.getElementById('contactEmail'), error: 'Please enter a valid email address' },
        phone: { element: document.getElementById('contactPhone'), error: 'Please enter a valid phone number' },
        subject: { element: document.getElementById('contactSubject'), error: 'Please enter a subject' },
        message: { element: document.getElementById('contactMessage'), error: 'Please enter your message' }
    };

    // Real-time validation on blur
    Object.keys(fields).forEach(function(key) {
        const field = fields[key];
        if (field.element) {
            field.element.addEventListener('blur', function() {
                validateField(key, field);
            });
            field.element.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    validateField(key, field);
                }
            });
        }
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate all fields
        Object.keys(fields).forEach(function(key) {
            if (!validateField(key, fields[key])) {
                isValid = false;
            }
        });

        if (isValid) {
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            setTimeout(function() {
                showFormToast('Your message has been sent successfully! We will get back to you soon.', 'success');
                contactForm.reset();
                // Remove validation classes
                Object.keys(fields).forEach(function(key) {
                    const field = fields[key];
                    if (field.element) {
                        field.element.classList.remove('is-valid', 'is-invalid');
                    }
                });
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        } else {
            showFormToast('Please fill in all required fields correctly.', 'error');
        }
    });

    function validateField(key, field) {
        const value = field.element.value.trim();
        let valid = true; 
        let errorMsg = field.error;

        if (value === '') {
            valid = false;
        } else {
            switch(key) {
                case 'email':
                    if (!isValidEmail(value)) {
                        valid = false;
                        errorMsg = 'Please enter a valid email address (e.g., name@example.com)';
                    }
                    break;
                case 'phone':
                    if (!isValidPhone(value)) {
                        valid = false;
                        errorMsg = 'Please enter a valid 10-digit phone number';
                    }
                    break;
                case 'message':
                    if (value.length < 10) {
                        valid = false;
                        errorMsg = 'Message must be at least 10 characters';
                    }
                    break;
                case 'name':
                    if (value.length < 3) {
                        valid = false;
                        errorMsg = 'Name must be at least 3 characters';
                    }
                    break;
                case 'subject':
                    if (value.length < 3) {
                        valid = false;
                        errorMsg = 'Subject must be at least 3 characters';
                    }
                    break;
            }
        }

        if (!valid) {
            field.element.classList.add('is-invalid');
            field.element.classList.remove('is-valid');
            const feedback = field.element.nextElementSibling;
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = errorMsg;
            }
        } else {
            field.element.classList.remove('is-invalid');
            field.element.classList.add('is-valid');
        }

        return valid;
    }
}

// ============================================
// Admission Form Validation
// ============================================
function initAdmissionForm() {
    const admissionForm = document.getElementById('admissionForm');
    if (!admissionForm) return;

    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const requiredFields = admissionForm.querySelectorAll('[required]');
        
        requiredFields.forEach(function(field) {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            } else {
                field.classList.remove('is-invalid');
                field.classList.add('is-valid');
                
                // Additional validation
                if (field.type === 'email' && !isValidEmail(field.value)) {
                    field.classList.add('is-invalid');
                    field.classList.remove('is-valid');
                    isValid = false;
                }
                
                if (field.type === 'tel' && !isValidPhone(field.value)) {
                    field.classList.add('is-invalid');
                    field.classList.remove('is-valid');
                    isValid = false;
                }
            }
        });

        // Check file upload
        const fileInput = admissionForm.querySelector('input[type="file"]');
        if (fileInput && fileInput.hasAttribute('required') && !fileInput.files.length) {
            fileInput.classList.add('is-invalid');
            isValid = false;
        }

        // Check terms agreement
        const termsCheck = admissionForm.querySelector('input[type="checkbox"]');
        if (termsCheck && !termsCheck.checked) {
            termsCheck.classList.add('is-invalid');
            isValid = false;
            showFormToast('Please agree to the terms and conditions.', 'error');
        }

        if (isValid) {
            const submitBtn = admissionForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;

            setTimeout(function() {
                showFormToast('Your application has been submitted successfully! We will contact you soon.', 'success');
                admissionForm.reset();
                requiredFields.forEach(function(f) {
                    f.classList.remove('is-valid', 'is-invalid');
                });
                if (termsCheck) termsCheck.classList.remove('is-invalid');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        } else {
            showFormToast('Please fill in all required fields correctly.', 'error');
            // Scroll to first error
            const firstError = admissionForm.querySelector('.is-invalid');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });

    // Real-time validation for admission form
    admissionForm.querySelectorAll('.form-control, .form-select').forEach(function(field) {
        field.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('is-invalid');
            } else if (this.value.trim()) {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    });
}

// ============================================
// Login Form Validation
// ============================================
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const email = document.getElementById('loginEmail');
        const password = document.getElementById('loginPassword');
        const remember = document.getElementById('rememberMe');

        // Validate email
        if (!email.value.trim()) {
            email.classList.add('is-invalid');
            isValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            email.classList.add('is-invalid');
            document.querySelector('#loginEmail + .invalid-feedback').textContent = 'Please enter a valid email address';
            isValid = false;
        } else {
            email.classList.remove('is-invalid');
            email.classList.add('is-valid');
        }

        // Validate password
        if (!password.value.trim()) {
            password.classList.add('is-invalid');
            isValid = false;
        } else if (password.value.length < 6) {
            password.classList.add('is-invalid');
            document.querySelector('#loginPassword + .invalid-feedback').textContent = 'Password must be at least 6 characters';
            isValid = false;
        } else {
            password.classList.remove('is-invalid');
            password.classList.add('is-valid');
        }

        if (isValid) {
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            submitBtn.disabled = true;

            setTimeout(function() {
                showFormToast('Login successful! Welcome back.', 'success');
                // Redirect to home after login
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 1000);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
}

// ============================================
// Register Form Validation
// ============================================
function initRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const name = document.getElementById('regName');
        const email = document.getElementById('regEmail');
        const phone = document.getElementById('regPhone');
        const password = document.getElementById('regPassword');
        const confirmPassword = document.getElementById('regConfirmPassword');
        const terms = document.getElementById('regTerms');

        // Validate name
        if (!name.value.trim() || name.value.trim().length < 3) {
            name.classList.add('is-invalid');
            isValid = false;
        } else {
            name.classList.remove('is-invalid');
            name.classList.add('is-valid');
        }

        // Validate email
        if (!email.value.trim() || !isValidEmail(email.value.trim())) {
            email.classList.add('is-invalid');
            isValid = false;
        } else {
            email.classList.remove('is-invalid');
            email.classList.add('is-valid');
        }

        // Validate phone
        if (!phone.value.trim() || !isValidPhone(phone.value.trim())) {
            phone.classList.add('is-invalid');
            isValid = false;
        } else {
            phone.classList.remove('is-invalid');
            phone.classList.add('is-valid');
        }

        // Validate password
        if (!password.value.trim() || password.value.length < 6) {
            password.classList.add('is-invalid');
            isValid = false;
        } else {
            password.classList.remove('is-invalid');
            password.classList.add('is-valid');
        }

        // Validate confirm password
        if (!confirmPassword.value.trim() || confirmPassword.value !== password.value) {
            confirmPassword.classList.add('is-invalid');
            isValid = false;
        } else {
            confirmPassword.classList.remove('is-invalid');
            confirmPassword.classList.add('is-valid');
        }

        // Validate terms
        if (!terms.checked) {
            terms.classList.add('is-invalid');
            isValid = false;
        } else {
            terms.classList.remove('is-invalid');
        }

        if (isValid) {
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            submitBtn.disabled = true;

            setTimeout(function() {
                showFormToast('Account created successfully! Please check your email to verify.', 'success');
                setTimeout(function() {
                    window.location.href = 'login.html';
                }, 1500);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        } else {
            showFormToast('Please fix all errors and try again.', 'error');
        }
    });

    // Real-time password strength indicator
    const passwordInput = document.getElementById('regPassword');
    const strengthBar = document.querySelector('.password-strength-bar');
    const strengthText = document.querySelector('.password-strength-text');

    if (passwordInput && strengthBar) {
        passwordInput.addEventListener('input', function() {
            const val = this.value;
            let strength = 0;
            
            if (val.length >= 6) strength += 25;
            if (val.match(/[a-z]/) && val.match(/[A-Z]/)) strength += 25;
            if (val.match(/\d/)) strength += 25;
            if (val.match(/[^a-zA-Z0-9]/)) strength += 25;

            strengthBar.style.width = strength + '%';
            strengthBar.style.background = strength < 50 ? '#dc3545' : strength < 75 ? '#ffc107' : '#28a745';
            
            if (strengthText) {
                if (strength < 25) strengthText.textContent = 'Weak';
                else if (strength < 50) strengthText.textContent = 'Fair';
                else if (strength < 75) strengthText.textContent = 'Good';
                else strengthText.textContent = 'Strong';
            }
        });
    }

    // Confirm password matching visual feedback
    const confirmInput = document.getElementById('regConfirmPassword');
    if (confirmInput && passwordInput) {
        confirmInput.addEventListener('input', function() {
            if (this.value !== passwordInput.value) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else if (this.value) {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
}

// ============================================
// Utility Functions
// ============================================

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[\d\s\+\-\(\)]{10,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

function showFormToast(message, type) {
    // Remove existing toast container
    const existing = document.querySelector('.toast-container');
    if (existing) existing.remove();

    const container = document.createElement('div');
    container.className = 'toast-container';
    container.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 99999;';

    const toast = document.createElement('div');
    toast.style.cssText = `
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        animation: slideDown 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 300px;
    `;

    const icon = document.createElement('i');
    icon.className = `fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`;
    toast.appendChild(icon);
    toast.appendChild(document.createTextNode(message));

    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        margin-left: auto;
        padding: 0 0 0 15px;
        opacity: 0.8;
    `;
    closeBtn.addEventListener('click', function() {
        container.remove();
    });
    toast.appendChild(closeBtn);

    container.appendChild(toast);
    document.body.appendChild(container);

    // Auto remove after 4 seconds
    setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(function() {
            container.remove();
        }, 300);
    }, 4000);
}

