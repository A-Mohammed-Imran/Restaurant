// ========================================
// TAJ RESTAURANT - VANILLA JAVASCRIPT
// Core functionality
// ========================================

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

const setMenuState = (isOpen) => {
    if (!mobileMenuBtn || !navMenu) return;
    mobileMenuBtn.classList.toggle('active', isOpen);
    navMenu.classList.toggle('active', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navMenu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
};

if (mobileMenuBtn && navMenu) {
    setMenuState(false);

    mobileMenuBtn.addEventListener('click', () => {
        setMenuState(!navMenu.classList.contains('active'));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMenuState(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            setMenuState(false);
        }
    });
}

// Smooth scrolling for all internal anchor links
const header = document.getElementById('header');
const anchorLinks = document.querySelectorAll('a[href^="#"]');

const smoothScrollTo = (hash) => {
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;

    const headerHeight = header ? header.offsetHeight : 0;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = targetPosition - headerHeight - 8;

    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
};

anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const hash = link.getAttribute('href');
        if (hash && hash.startsWith('#') && hash.length > 1) {
            const target = document.querySelector(hash);
            if (target) {
                e.preventDefault();
                smoothScrollTo(hash);

                // Close mobile menu if open
                if (mobileMenuBtn && navMenu && navMenu.classList.contains('active')) {
                    setMenuState(false);
                }
            }
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Menu Filtering
const categoryBtns = document.querySelectorAll('.category-btn');
const menuItems = document.querySelectorAll('.menu-item');

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        // Get the category
        const category = btn.getAttribute('data-category');

        // Filter menu items
        menuItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (itemCategory === category) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// Reservation Form Handling
const reservationForm = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');

if (reservationForm) {
    // Set minimum date to today
    const dateInput = document.getElementById('resDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            date: document.getElementById('resDate').value,
            time: document.getElementById('resTime').value,
            guests: document.getElementById('resGuests').value,
            name: document.getElementById('resName').value,
            email: document.getElementById('resEmail').value,
            phone: document.getElementById('resPhone').value,
            requests: document.getElementById('resRequests').value,
            terms: document.getElementById('resTerms').checked
        };

        // Validate all required fields
        if (!formData.date || !formData.time || !formData.guests || !formData.name || !formData.email || !formData.phone || !formData.terms) {
            showMessage('Please fill in all required fields', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }

        // Validate phone format (basic)
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(formData.phone)) {
            showMessage('Please enter a valid phone number', 'error');
            return;
        }

        // Show success message
        showMessage('Thank you! Your reservation request has been received. We will confirm shortly.', 'success');

        // Reset form
        reservationForm.reset();

        // Log data (in real scenario, this would be sent to server)
        console.log('Reservation Data:', formData);
    });
}

// Show form message
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.remove('success', 'error');
    formMessage.classList.add(type);
    formMessage.style.display = 'block';

    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// Gallery Filtering
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        // Remove active class from all filters
        galleryFilters.forEach(f => f.classList.remove('active'));
        // Add active class to clicked filter
        filter.classList.add('active');

        // Get the filter value
        const filterValue = filter.getAttribute('data-filter');

        // Filter gallery items
        galleryItems.forEach(item => {
            const itemFilter = item.getAttribute('data-filter');
            if (filterValue === 'all' || itemFilter === filterValue) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

console.log('Taj Restaurant - Initialized');
