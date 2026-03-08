document.addEventListener('DOMContentLoaded', function () {
    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.querySelector('nav');

    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
    }

    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (contactForm && nameInput && emailInput) {
        contactForm.addEventListener('submit', function (event) {
            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();

            if (!nameValue || !emailValue) {
                event.preventDefault();
                alert('Please fill in both the Name and Email fields before submitting the form.');
                return;
            }

            // For this portfolio, prevent actual submission and show a confirmation message
            event.preventDefault();
            alert('Thank you for your message!');
            contactForm.reset();
        });
    }

    // Dark mode toggle
    const themeToggle = document.getElementById('theme-toggle');

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        });
    }
});

