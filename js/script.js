const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const hue = 0;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Handle Window Resize
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Mouse Object
const mouse = {
    x: undefined,
    y: undefined,
};

canvas.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
    // Add particles on move
    for (let i = 0; i < 2; i++) {
        particlesArray.push(new Particle());
    }
});

// Particle Class
class Particle {
    constructor() {
        this.x = mouse.x;
        this.y = mouse.y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = 'rgba(0, 210, 255, 1)'; // Cyan
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.size > 0.1) this.size -= 0.05;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function handleParticles() {
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        // Draw connections
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 50) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 210, 255, ${0.3 - distance/150})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }

        if (particlesArray[i].size <= 0.1) {
            particlesArray.splice(i, 1);
            i--;
        }
    }
}

function animate() {
    // Semi-transparent clear for trail effect
    ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    handleParticles();
    requestAnimationFrame(animate);
}

animate();

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Glitch Effect Enhancement (Optional JS logic if we want random glitching)
const glitchText = document.querySelector('.glitch');
setInterval(() => {
    if(Math.random() > 0.95) {
        glitchText.style.textShadow = '2px 0 #ff0099, -2px 0 #00d2ff';
        setTimeout(() => {
            glitchText.style.textShadow = 'none';
        }, 100);
    }
}, 100);
