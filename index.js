const welcBtn = document.getElementById('welcBtn');
const intro = document.getElementById('welcomePage');
const overlay = document.getElementById('overlay');
const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

welcBtn.addEventListener('click', () => {
    intro.style.transition = 'opacity 0.5s ease';
    overlay.style.transition = 'opacity 0.5s ease';

    intro.style.opacity = '0';
    overlay.style.opacity = '0';

    setTimeout(() => {
        intro.style.display = 'none';
        overlay.style.display = 'none';
    }, 500);
});