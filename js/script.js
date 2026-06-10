// Google Apps Script URL
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyC0JHEtRLVkul2_b4dMltyjL5V6U2E1NEW63NF20xhfZRh-zd5kgvbuY-h-yoJkU4/exec";

// Scroll to form section
function scrollToForm() {
    const captureSection = document.getElementById('capture');
    if (captureSection) {
        captureSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Form validation
function validateForm() {
    let isValid = true;
    const fields = [
        { id: 'fullName', type: 'text', name: 'Full Name' },
        { id: 'businessName', type: 'text', name: 'Business Name' },
        { id: 'email', type: 'email', name: 'Email' },
        { id: 'industry', type: 'select', name: 'Industry' },
        { id: 'mainProfile', type: 'text', name: 'Main Profile' },
        { id: 'challenge', type: 'text', name: 'Challenge' }
    ];

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const errorMsg = input.parentElement.querySelector('.error-text');
        let valid = true;

        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            valid = emailRegex.test(input.value.trim());
        } else if (field.type === 'select') {
            valid = input.value !== '' && input.value !== 'Select an Industry';
        } else {
            valid = input.value.trim() !== '';
        }

        if (!valid) {
            errorMsg.style.display = 'block';
            isValid = false;
        } else {
            errorMsg.style.display = 'none';
        }
    });

    return isValid;
}

// Show success message
function showSuccess() {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.className = 'form-message success';
    messageDiv.textContent = '✓ Your growth plan request has been sent! Check your email for more details.';
    messageDiv.style.display = 'block';
    
    document.getElementById('growthForm').reset();
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('formLoading').style.display = 'none';
    
    // Clear error messages
    document.querySelectorAll('.error-text').forEach(el => {
        el.style.display = 'none';
    });
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Show error message
function showError(message) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.className = 'form-message error';
    messageDiv.textContent = '✗ There was an error submitting your form. Please try again.';
    messageDiv.style.display = 'block';
    
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('formLoading').style.display = 'none';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('growthForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate form
            if (!validateForm()) {
                return;
            }

            // Show loading state
            document.getElementById('submitBtn').disabled = true;
            document.getElementById('formLoading').style.display = 'block';

            // Get form values
            const name = document.getElementById('fullName').value.trim();
            const businessName = document.getElementById('businessName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const industry = document.getElementById('industry').value.trim();
            const mainProfile = document.getElementById('mainProfile').value.trim();
            const website = document.getElementById('website').value.trim();
            const challenge = document.getElementById('challenge').value.trim();

            // Build URL with query parameters
            const url = SCRIPT_URL + "?" + new URLSearchParams({
                name: name,
                businessName: businessName,
                email: email,
                phone: phone,
                industry: industry,
                mainProfile: mainProfile,
                website: website,
                challenge: challenge
            });

            // Send request to Google Apps Script
            fetch(url, {
                method: "GET",
                mode: "no-cors"
            })
            .then(() => {
                showSuccess();
            })
            .catch((error) => {
                console.error('Error:', error);
                showError(error.message);
            });
        });

        // Clear error messages on input
        document.querySelectorAll('.form-control-custom').forEach(input => {
            input.addEventListener('input', function() {
                const errorMsg = this.parentElement.querySelector('.error-text');
                if (errorMsg) {
                    errorMsg.style.display = 'none';
                }
            });
            
            input.addEventListener('change', function() {
                const errorMsg = this.parentElement.querySelector('.error-text');
                if (errorMsg) {
                    errorMsg.style.display = 'none';
                }
            });
        });
    }
});