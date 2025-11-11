// contact.js - Responsive Contact Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact form');
    const successMessage = document.createElement('div');
    
    // Create and style success message
    successMessage.className = 'success-message';
    successMessage.textContent = 'Thank you for contacting me! I\'ll get back to you soon.';
    successMessage.style.cssText = `
        background: rgba(76, 175, 80, 0.8);
        padding: 15px;
        border-radius: 8px;
        text-align: center;
        margin-top: 20px;
        display: none;
        color: white;
        font-weight: bold;
    `;
    
    // Insert success message after the form
    contactForm.parentNode.insertBefore(successMessage, contactForm.nextSibling);

    // Create error message elements for each input
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            color: #ff4d4d;
            font-size: 0.9rem;
            margin-top: -10px;
            margin-bottom: 10px;
            display: none;
        `;
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
    });

    // Form validation function
    function validateForm() {
        let isValid = true;
        
        // Get form values
        const fullName = document.querySelector('input[placeholder="Full Name"]').value.trim();
        const email = document.querySelector('input[placeholder="Email Address"]').value.trim();
        const phone = document.querySelector('input[placeholder="Mobile Number "]').value.trim();
        const subject = document.querySelector('input[placeholder="Email Subjects"]').value.trim();
        const message = document.querySelector('#msg').value.trim();
        
        // Validate full name
        if (fullName === '') {
            showError('input[placeholder="Full Name"]', 'Please enter your full name');
            isValid = false;
        } else {
            hideError('input[placeholder="Full Name"]');
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            showError('input[placeholder="Email Address"]', 'Please enter your email address');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('input[placeholder="Email Address"]', 'Please enter a valid email address');
            isValid = false;
        } else {
            hideError('input[placeholder="Email Address"]');
        }
        
        // Validate phone (basic validation)
        const phoneRegex = /^[\+]?[0-9]{10,15}$/;
        const cleanPhone = phone.replace(/\s/g, '');
        if (cleanPhone === '') {
            showError('input[placeholder="Mobile Number "]', 'Please enter your phone number');
            isValid = false;
        } else if (!phoneRegex.test(cleanPhone)) {
            showError('input[placeholder="Mobile Number "]', 'Please enter a valid phone number');
            isValid = false;
        } else {
            hideError('input[placeholder="Mobile Number "]');
        }
        
        // Validate subject
        if (subject === '') {
            showError('input[placeholder="Email Subjects"]', 'Please enter a subject');
            isValid = false;
        } else {
            hideError('input[placeholder="Email Subjects"]');
        }
        
        // Validate message
        if (message === '') {
            showError('#msg', 'Please enter your message');
            isValid = false;
        } else {
            hideError('#msg');
        }
        
        return isValid;
    }
    
    // Show error message for specific input
    function showError(selector, message) {
        const input = document.querySelector(selector);
        const errorElement = input.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            
            // Add error styling to input
            input.style.borderColor = '#ff4d4d';
            input.style.backgroundColor = 'rgba(255, 77, 77, 0.1)';
        }
    }
    
    // Hide error message for specific input
    function hideError(selector) {
        const input = document.querySelector(selector);
        const errorElement = input.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.style.display = 'none';
            
            // Remove error styling from input
            input.style.borderColor = '';
            input.style.backgroundColor = '';
        }
    }
    
    // Handle form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // In a real application, you would send the form data to a server here
            // For this example, we'll just show the success message
            
            // Show success message
            successMessage.style.display = 'block';
            
            // Show the original alert (keeping your existing functionality)
            alert('Thank you for contacting me');
            
            // Reset form after 5 seconds
            setTimeout(function() {
                contactForm.reset();
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
    
    // Real-time validation for better UX
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            // Trigger validation when user leaves the field
            validateForm();
        });
        
        input.addEventListener('input', function() {
            // Clear error when user starts typing
            const selector = this.placeholder ? 
                `input[placeholder="${this.placeholder}"]` : 
                (this.id ? `#${this.id}` : '');
            
            if (selector) {
                hideError(selector);
            }
        });
    });

    // Make contact section responsive with JavaScript enhancements
    function makeContactResponsive() {
        const contactSection = document.querySelector('.contact');
        const socialMedia = document.querySelector('.social-media');
        const contactInfo = document.querySelector('.contact-info');
        
        // Create contact info container if it doesn't exist
        if (!contactInfo) {
            const infoItems = contactSection.querySelectorAll('.info-item');
            const newContactInfo = document.createElement('div');
            newContactInfo.className = 'contact-info';
            
            infoItems.forEach(item => {
                newContactInfo.appendChild(item);
            });
            
            const heading = contactSection.querySelector('h3');
            heading.parentNode.insertBefore(newContactInfo, heading.nextSibling);
        }
        
        // Adjust layout based on screen size
        function adjustLayout() {
            const screenWidth = window.innerWidth;
            
            if (screenWidth <= 768) {
                // Mobile adjustments
                contactSection.style.padding = '20px';
                socialMedia.style.justifyContent = 'center';
                socialMedia.style.flexWrap = 'wrap';
                
                // Adjust social media icons size for mobile
                const socialIcons = socialMedia.querySelectorAll('a');
                socialIcons.forEach(icon => {
                    icon.style.width = '40px';
                    icon.style.height = '40px';
                    icon.style.fontSize = '1.2rem';
                });
            } else {
                // Desktop styles
                contactSection.style.padding = '';
                socialMedia.style.justifyContent = '';
                
                // Reset social media icons size
                const socialIcons = socialMedia.querySelectorAll('a');
                socialIcons.forEach(icon => {
                    icon.style.width = '';
                    icon.style.height = '';
                    icon.style.fontSize = '';
                });
            }
        }
        
        // Initial adjustment
        adjustLayout();
        
        // Adjust on window resize
        window.addEventListener('resize', adjustLayout);
    }
    
    // Initialize responsive features
    makeContactResponsive();
});