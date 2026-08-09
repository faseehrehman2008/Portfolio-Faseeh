// script.js – floating CSS particles

(function() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const count = 60;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = 3 + Math.random() * 8;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = 15 + Math.random() * 25 + 's';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.opacity = 0.15 + Math.random() * 0.3;
        container.appendChild(particle);
    }
})();