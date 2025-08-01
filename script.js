document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.getElementById('newsletterForm');
    const fullNameInput = document.getElementById('fullName');
    const emailAddressInput = document.getElementById('emailAddress');
    const subscribeBtn = document.getElementById('subscribeBtn');
    const fullNameError = document.getElementById('fullNameError');
    const emailAddressError = document.getElementById('emailAddressError');
    const successMessage = document.getElementById('successMessage');

    // Function to show an error message
    const showError = (element, message) => {
        element.textContent = message;
        element.style.display = 'block';
        element.previousElementSibling.classList.add('error'); // Add error class to input for styling
    };

    // Function to hide an error message
    const hideError = (element) => {
        element.textContent = '';
        element.style.display = 'none';
        element.previousElementSibling.classList.remove('error'); // Remove error class from input
    };

    // Function to validate email format using a regular expression
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Event listener for form submission
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the default form submission behavior

        let formIsValid = true;

        // Reset all error messages and hide success message before re-validation
        hideError(fullNameError);
        hideError(emailAddressError);
        successMessage.style.display = 'none';
        successMessage.classList.remove('show'); // Remove 'show' class to reset animation state

        // Validate Full Name field
        if (fullNameInput.value.trim() === '') {
            showError(fullNameError, 'Full Name is required.');
            formIsValid = false;
        }

        // Validate Email Address field
        if (emailAddressInput.value.trim() === '') {
            showError(emailAddressError, 'Email Address is required.');
            formIsValid = false;
        } else if (!isValidEmail(emailAddressInput.value.trim())) {
            showError(emailAddressError, 'Please enter a valid email address.');
            formIsValid = false;
        }

        // If all validations pass
        if (formIsValid) {
            // Simulate a successful form submission (e.g., sending data to a server or API)
            console.log('Form submitted successfully!');
            console.log('Full Name:', fullNameInput.value.trim());
            console.log('Email Address:', emailAddressInput.value.trim());

            // Display success message
            successMessage.textContent = 'Thank you for subscribing!';
            successMessage.style.display = 'block';
            successMessage.classList.add('show'); // Add 'show' class to trigger fade-in animation

            // Disable the subscribe button to prevent multiple submissions
            subscribeBtn.disabled = true;

            // Optional: Clear the form fields after successful submission
            newsletterForm.reset();

            // Optional: Re-enable the button and hide the success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show'); // Fade out
                setTimeout(() => {
                    successMessage.style.display = 'none'; // Hide after fade out
                    subscribeBtn.disabled = false; // Re-enable button
                }, 500); // Match CSS transition duration for a smooth hide
            }, 4000); // Message visible for 4 seconds before starting to fade
        }
    });

    // Optional: Real-time validation for a better user experience
    // Hide error messages as the user starts typing valid input
    fullNameInput.addEventListener('input', () => {
        if (fullNameInput.value.trim() !== '') {
            hideError(fullNameError);
        }
    });

    emailAddressInput.addEventListener('input', () => {
        if (emailAddressInput.value.trim() !== '' && isValidEmail(emailAddressInput.value.trim())) {
            hideError(emailAddressError);
        }
    });
});