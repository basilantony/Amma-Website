// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Reveal Animation using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Provide default reveal class if elements don't already have it
    const revealElements = document.querySelectorAll('.reveal, .timeline-item, .wish-card, .gallery-item');
    revealElements.forEach(el => {
        el.classList.add('reveal'); // Ensure class exists for logic
        observer.observe(el);
    });

    // 2. Interactive Click Effect (Spawning Hearts)
    document.body.addEventListener('click', (e) => {
        // Exclude specific elements if necessary, but a global click is fun for this theme
        spawnHeart(e.clientX, e.clientY);
    });

    function spawnHeart(x, y) {
        const heart = document.createElement('div');
        heart.classList.add('click-heart');
        heart.innerHTML = '❤️';
        
        // Randomize slight offset
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;
        
        heart.style.left = `${x + offsetX}px`;
        heart.style.top = `${y + offsetY}px`;
        
        document.body.appendChild(heart);

        // Remove the element after animation ends
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }

    // 3. Floating Background Elements Generator
    function createFloatingElement() {
        const icons = ['✨', '🌸', '💖', '💐'];
        const el = document.createElement('div');
        el.classList.add('floating-bg-icon');
        el.innerHTML = icons[Math.floor(Math.random() * icons.length)];
        
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = Math.random() * 10 + 10 + 's'; // 10s to 20s
        el.style.opacity = Math.random() * 0.4 + 0.1; // 0.1 to 0.5
        el.style.fontSize = Math.random() * 20 + 10 + 'px'; // 10px to 30px
        
        document.body.appendChild(el);

        // Remove element after it floats past the screen
        setTimeout(() => {
            el.remove();
        }, 20000);
    }

    // Create a new floating element every 2 seconds
    setInterval(createFloatingElement, 2000);
    
    // Initially create some floating elements
    for(let i=0; i<10; i++) {
        setTimeout(createFloatingElement, Math.random() * 2000);
    }
});
