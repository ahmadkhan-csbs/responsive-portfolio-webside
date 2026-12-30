/*========== menu icon navbar ==========*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

function enableKeyboard(control, name) {
    control.setAttribute('role', 'button');
    control.setAttribute('aria-label', name);
    control.tabIndex = 0;
    control.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (!event.repeat) control.click();
        }
    });
}

enableKeyboard(menuIcon, 'Navigation menu');
menuIcon.setAttribute('aria-expanded', 'false');
function closeMenu() {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
    menuIcon.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', event => {
    if (!menuIcon.contains(event.target) &&
        (!navbar.contains(event.target) || event.target.closest('a'))) closeMenu();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navbar.classList.contains('active')) {
        closeMenu();
        menuIcon.focus();
    }
});

menuIcon.onclick = event => {
    menuIcon.classList.toggle('bx-x');
    const open = navbar.classList.toggle('active');
    menuIcon.setAttribute('aria-expanded', String(open));
    if (open && event.detail === 0) navbar.querySelector('a')?.focus();
};

window.matchMedia('(max-width: 768px)').addEventListener('change', closeMenu);


/*========== scroll sections active link ==========*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.toggle('active', links.hash === '#' + id);
            });
        };
    });


/*========== sticky navbar ==========*/
let header = document.querySelector('.header');

header.classList.toggle('sticky', window.scrollY > 100);


// Keyboard focus can scroll the page on small screens.
if (!navbar.contains(document.activeElement)) closeMenu();

};


/*========== dark light mode ==========*/
let darkModeIcon = document.querySelector('#darkMode-icon');

enableKeyboard(darkModeIcon, 'Dark mode');
function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    darkModeIcon.classList.toggle('bx-sun', dark);
    darkModeIcon.classList.toggle('bx-moon', !dark);
    darkModeIcon.setAttribute('aria-pressed', String(dark));
}

let dark = document.body.classList.contains('dark-mode');
try {
    const saved = localStorage.getItem('portfolio-color-mode');
    if (saved === 'dark' || saved === 'light') dark = saved === 'dark';
} catch { /* Storage is optional. */ }
applyTheme(dark);

darkModeIcon.onclick = () => {
    const next = !document.body.classList.contains('dark-mode');
    applyTheme(next);
    try {
        localStorage.setItem('portfolio-color-mode', next ? 'dark' : 'light');
    } catch { /* Keep the current tab usable. */ }
};


/*========== scroll reveal ==========*/
if (typeof ScrollReveal === 'function' && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    ScrollReveal({
        // reset: true,
        distance: '80px',
        duration: 2000,
        delay: 200
    });
    
    ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
    ScrollReveal().reveal('.home-img img, .services-container, .portfolio-box, .testimonial-wrapper, .contact form', { origin: 'bottom' });
    ScrollReveal().reveal('.home-content h1, .about-img img', { origin: 'left' });
    ScrollReveal().reveal('.home-content h3, .home-content p, .about-content', { origin: 'right' });
}
