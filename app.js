// Premium Peach Birthday App Logic

const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
const celebrateBtn = document.getElementById('celebrate-btn');
const cakeBtn = document.getElementById('cake-btn');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
const musicText = document.getElementById('music-text');
const audio = document.getElementById('birthday-audio');
const floatingContainer = document.getElementById('floating-icons');
const blowBtn = document.getElementById('blow-btn');
const flame = document.querySelector('.flame');
const letterBtn = document.getElementById('letter-btn');
const letterModal = document.getElementById('letter-modal');
const closeLetter = document.getElementById('close-letter');
const balloonLayer = document.getElementById('balloon-layer');

let particles = [];
const particleCount = 200;
const colors = [
    '#ff7675', '#fd79a8', '#f1c40f', '#55efc4', '#74b9ff', 
    '#a29bfe', '#fab1a0', '#ffeaa7', '#55efc4', '#81ecec'
];

// Resize Canvas
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Particle Class
class Particle {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 8 + 4;
        this.speedX = (Math.random() - 0.5) * 10;
        this.speedY = -Math.random() * 15 - 10;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.opacity = 1;
        this.gravity = 0.25;
    }

    update() {
        this.x += this.speedX;
        this.speedY += this.gravity;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        
        if (this.y > canvas.height + 50) {
            this.opacity -= 0.02;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        // Draw squares or circles randomly
        if (this.size > 8) {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// Celebration Trigger
function celebrate() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    animate();
    
    // Pulse the card
    const card = document.getElementById('main-card');
    card.style.transform = 'scale(1.05)';
    setTimeout(() => {
        card.style.transform = 'scale(1)';
    }, 200);
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let allFaded = true;
    
    particles.forEach(p => {
        if (p.opacity > 0) {
            p.update();
            p.draw();
            allFaded = false;
        }
    });

    if (!allFaded) {
        requestAnimationFrame(animate);
    }
}

// Audio Logic
let isPlaying = false;
function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        musicIcon.innerText = '🎵';
        musicText.innerText = 'Play Music';
    } else {
        audio.play().catch(err => console.log("User interaction required for audio"));
        musicIcon.innerText = '⏸️';
        musicText.innerText = 'Pause Music';
    }
    isPlaying = !isPlaying;
}

// Floating Elements Generator
function createFloatingIcons() {
    const icons = ['🎶', '💖', '✨', '🍫', '🍪', '🍬', '🍭', '🎀'];
    for (let i = 0; i < 20; i++) {
        const icon = document.createElement('div');
        icon.className = 'icon';
        icon.innerText = icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 100 + 'vw';
        icon.style.animationDuration = (Math.random() * 8 + 8) + 's';
        icon.style.animationDelay = (Math.random() * 5) + 's';
        icon.style.fontSize = (Math.random() * 25 + 15) + 'px';
        floatingContainer.appendChild(icon);
    }
}

// Slideshow Logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}
setInterval(nextSlide, 4000);

// Balloon Logic
function createBalloon() {
    const balloon = document.createElement('div');
    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#fab1a0'];
    const r = Math.floor(Math.random() * colors.length);
    
    balloon.className = 'balloon';
    balloon.innerHTML = `
        <svg width="40" height="50" viewBox="0 0 40 50">
            <path d="M20 0C8.954 0 0 8.954 0 20C0 31.046 8.954 40 20 40C31.046 40 40 31.046 40 20C40 8.954 31.046 0 20 0Z" fill="${colors[r]}"/>
            <path d="M20 40L18 45H22L20 40Z" fill="${colors[r]}"/>
            <path d="M20 45C20 45 25 47 25 50" stroke="#ccc" fill="none"/>
        </svg>
    `;
    
    const startX = Math.random() * (window.innerWidth - 50);
    balloon.style.left = startX + 'px';
    balloon.style.top = window.innerHeight + 'px';
    
    balloonLayer.appendChild(balloon);
    
    let pos = window.innerHeight;
    const speed = Math.random() * 2 + 1;
    
    function move() {
        pos -= speed;
        balloon.style.top = pos + 'px';
        if (pos > -60) {
            requestAnimationFrame(move);
        } else {
            balloon.remove();
        }
    }
    requestAnimationFrame(move);
    
    balloon.onclick = (e) => {
        e.stopPropagation();
        celebrate();
        balloon.style.transform = 'scale(0) rotate(20deg)';
        setTimeout(() => balloon.remove(), 200);
    };
}
setInterval(createBalloon, 2000);

// Candle Logic
blowBtn.onclick = () => {
    flame.classList.toggle('out');
    if (flame.classList.contains('out')) {
        blowBtn.innerText = '🕯️ Light Candle';
        celebrate();
    } else {
        blowBtn.innerText = '🌬️ Blow Candle';
    }
};

// Letter Modal
letterBtn.onclick = () => letterModal.classList.add('active');
closeLetter.onclick = () => letterModal.classList.remove('active');
window.onclick = (e) => {
    if (e.target === letterModal) letterModal.classList.remove('active');
};

// Event Listeners
celebrateBtn.addEventListener('click', celebrate);
cakeBtn.addEventListener('click', celebrate);
musicBtn.addEventListener('click', toggleMusic);

// Initial Setup
createFloatingIcons();
for(let i=0; i<5; i++) setTimeout(createBalloon, i * 500);

// Bonus: Auto-celebrate after 1s
setTimeout(celebrate, 1000);
