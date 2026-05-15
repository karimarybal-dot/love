document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('loveBtn');
    const card = document.querySelector('.card');
    const finalMessage = document.getElementById('finalMessage');
    const bgContainer = document.getElementById('bgHearts');
    
    // 1. Создаем фоновые плавающие сердечки
    createBackgroundHearts();

    btn.addEventListener('click', () => {
        // Анимация исчезновения карточки
        card.classList.add('fade-out');
        
        // Запуск конфетти
        startConfetti();

        // Появление сообщения с небольшой задержкой
        setTimeout(() => {
            finalMessage.classList.remove('hidden');
            finalMessage.classList.add('visible');
            
            // Дополнительный залп сердечек вокруг текста
            createExplosion(window.innerWidth / 2, window.innerHeight / 2);
        }, 500);
    });

    function createBackgroundHearts() {
        const heartSymbols = ['❤️', '💖', '💕', '🌸'];
        const count = 20; // Количество фоновых элементов

        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            // Рандомная позиция и размер
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
            heart.style.animationDelay = (Math.random() * 5) + 's';
            
            bgContainer.appendChild(heart);
        }
    }

    // Функция взрыва сердечек в точке клика/центре
    function createExplosion(x, y) {
        const particlesCount = 30;
        for (let i = 0; i < particlesCount; i++) {
            const particle = document.createElement('div');
            particle.textContent = ['❤️', '💖', '✨'][Math.floor(Math.random() * 3)];
            particle.style.position = 'fixed';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.fontSize = (Math.random() * 20 + 10) + 'px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '100';
            particle.style.transition = 'all 1s ease-out';
            
            document.body.appendChild(particle);

            // Вычисляем случайное направление
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 200 + 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;

            // Запускаем анимацию в следующем кадре
            requestAnimationFrame(() => {
                particle.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
                particle.style.opacity = '0';
            });

            // Удаляем элемент
            setTimeout(() => particle.remove(), 1000);
        }
    }

    // --- Простой скрипт конфетти (без внешних библиотек) ---
    function startConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const pieces = [];
        const colors = ['#ff4757', '#ff6b81', '#ffa502', '#2ed573', '#1e90ff'];

        for (let i = 0; i < 150; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 3 + 2,
                angle: Math.random() * 360,
                spin: Math.random() * 5 - 2.5
            });
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            pieces.forEach((p) => {
                ctx.save();
                ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
                ctx.rotate(p.angle * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();

                p.y += p.speed;
                p.angle += p.spin;

                if (p.y > canvas.height) {
                    p.y = -20;
                    p.x = Math.random() * canvas.width;
                }
            });

            requestAnimationFrame(draw);
        }

        draw();
    }
});