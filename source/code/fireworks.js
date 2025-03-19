function makeFireworkOn(div){
    const rect = div.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.classList.add('firework-particle');
        particle.style.top = `${y}px`;
        particle.style.left = `${x}px`;
        particle.style.backgroundColor = getRandomColor();
        particle.style.animationDelay = `${i * 0.1}s`;
        div.appendChild(particle);

        // Remove the particle after the animation ends
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}