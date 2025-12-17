// Animate main image on page load
window.addEventListener('DOMContentLoaded', () => {
    const mainImage = document.querySelector('main img');
    mainImage.style.transform = 'scale(0)';
    mainImage.style.transition = 'transform 1s ease-in-out';

    setTimeout(() => {
        mainImage.style.transform = 'scale(1)';
    }, 100);

// Animate search input focus
    const searchInput = document.querySelector('main input[type="text"]');
    searchInput.addEventListener('focus', () => {
        searchInput.style.border = '2px solid #e3201b';
        searchInput.style.boxShadow = '0 0 15px #e3201b';
    });

    searchInput.addEventListener('blur', () => {
        searchInput.style.border = 'none';
        searchInput.style.boxShadow = 'none';
    });
});
