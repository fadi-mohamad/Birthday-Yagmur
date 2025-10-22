const intro = document.getElementById('intro');
const introText = document.getElementById('introText');
const mainContent = document.getElementById('mainContent');
const blowButton = document.getElementById('blowButton');
const blowMessage = document.getElementById('blowMessage');
const flames = document.querySelectorAll('.flame');
const confettiCanvas = document.getElementById('confetti');
const ctx = confettiCanvas.getContext('2d');
const extraButton = document.getElementById('extraButton');
const specialMessage = document.getElementById('specialMessage');

let confettiPieces = [];

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Giriş Typing Animasyon
const introTextContent = "Bu sana özel hazırlandı...";
let introIndex = 0;

function typeIntro() {
    if (introIndex < introTextContent.length) {
        introText.textContent += introTextContent.charAt(introIndex);
        introIndex++;
        setTimeout(typeIntro, 100);
    } else {
        setTimeout(() => {
            intro.style.display = 'none';
            mainContent.style.display = 'block';
        }, 1000);
    }
}

window.addEventListener('load', () => {
    typeIntro();
});

blowButton.addEventListener('click', () => {
    flames.forEach(flame => flame.style.display = 'none');
    blowButton.style.display = 'none';
    blowMessage.textContent = "Mumlar söndü 🎉";
    startConfetti();
    startHeartExplosion();
    extraButton.classList.remove('hidden');
});

extraButton.addEventListener('click', () => {
    extraButton.style.display = 'none';
    typeSpecialMessage();
});

function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function startConfetti() {
    confettiPieces = [];
    for (let i = 0; i < 300; i++) {
        confettiPieces.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height,
            size: Math.random() * 8 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            speed: Math.random() * 3 + 1,
        });
    }
    requestAnimationFrame(updateConfetti);
}

function updateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.y += p.speed;
        if (p.y > confettiCanvas.height) {
            p.y = 0;
            p.x = Math.random() * confettiCanvas.width;
        }
    });

    requestAnimationFrame(updateConfetti);
}

function startHeartExplosion() {
    for (let i = 0; i < 100; i++) {
        createEmoji('💖');
    }
}

function createEmoji(emoji) {
    const el = document.createElement('div');
    el.textContent = emoji;
    el.style.position = 'fixed';
    el.style.left = Math.random() * window.innerWidth + 'px';
    el.style.top = Math.random() * window.innerHeight + 'px';
    el.style.fontSize = Math.random() * 30 + 20 + 'px';
    el.style.opacity = 1;
    document.body.appendChild(el);

    let y = parseFloat(el.style.top);
    let opacity = 1;

    function animate() {
        y -= 1;
        opacity -= 0.01;
        el.style.top = y + 'px';
        el.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            el.remove();
        }
    }

    animate();
}

// Yağmur’a özel mesaj (typing efektli)
const specialText = `Yağmur...

Henüz çok uzun zaman geçirmedik belki ama, sana dair hissettiklerim çok derin ve gerçek. 
Seni ilk duyduğum an, o sesin içime işledi. Sanki tanıdığım her şey susmuştu ve sadece sen konuşuyordun.

Hayat, bazen karşımıza birdenbire çıkan güzel sürprizlerle dolu. Sen de benim karşıma çıkan en güzel sürpriz oldun. 
Gözlerin gibi, sesin gibi içten, samimi ve sıcacık bir kalbin var. Bu özel gününde yanında olamasam da, kalbim seninle.

Doğum günün kutlu olsun prensesim… nice mutlu yıllara, birlikte yürümek dileğiyle.

Seni tanıdığım için çok mutluyum. 💖`;

let specialIndex = 0;

function typeSpecialMessage() {
    specialMessage.classList.remove('hidden');
    if (specialIndex < specialText.length) {
        specialMessage.textContent += specialText.charAt(specialIndex);
        specialIndex++;
        setTimeout(typeSpecialMessage, 40);
    }
}
