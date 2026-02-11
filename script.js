document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('revealBtn');
    const hiddenContent = document.getElementById('hiddenContent');
    const heartsContainer = document.getElementById('heartsContainer');

    // Button Interaction
    btn.addEventListener('click', () => {
        hiddenContent.classList.toggle('open');
        if (hiddenContent.classList.contains('open')) {
            btn.textContent = 'Close';
            spawnBurstHearts();
        } else {
            btn.textContent = 'Open My Valentine';
        }
    });

    // Background Floating Hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        // Random Position
        heart.style.left = Math.random() * 100 + 'vw';

        // Random Size
        const size = Math.random() * 15 + 10; // 10px to 25px
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';

        // Random Color Variation (slightly different pinks/reds)
        const colors = ['#ff4d6d', '#c9184a', '#ff758f', '#a4133c'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.backgroundColor = color;

        // Pseudo elements need to match
        const styleSheet = document.createElement("style");
        styleSheet.innerText = `
            .dynamic-heart-${Date.now()}::before, .dynamic-heart-${Date.now()}::after {
                background-color: ${color} !important;
            }
        `;
        // Note: Changing pseudo element styles dynamically is hard without CSS variables or new classes
        // Simplified: We'll stick to CSS defined color or use CSS var
        heart.style.setProperty('--primary-color', color);

        // Random Animation Duration
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's'; // 5-10s

        heartsContainer.appendChild(heart);

        // Cleanup
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // Spawn hearts continuously
    setInterval(createHeart, 500);

    // Burst of hearts on click
    function spawnBurstHearts() {
        for (let i = 0; i < 20; i++) {
            setTimeout(createHeart, i * 100);
        }
    }
});
