document.getElementById('year').textContent = new Date().getFullYear();

document.addEventListener('DOMContentLoaded',
    () => {
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        hamburger.addEventListener('click', () => { navLinks.classList.toggle('show'); });
    });



