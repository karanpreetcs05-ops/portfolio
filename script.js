window.addEventListener('scroll', () => {
    let nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 10%';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    } else {
        nav.style.padding = '2rem 10%';
        nav.style.boxShadow = 'none';
    }
});