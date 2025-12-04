// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    console.log('ALTA Website loaded');
    
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
});