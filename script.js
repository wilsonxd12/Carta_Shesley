document.addEventListener('DOMContentLoaded', () => {
    const btnRevelar = document.getElementById('btn-revelar');
    const sorpresaDiv = document.getElementById('sorpresa');
    
    // Configuración del Carrusel
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    btnRevelar.addEventListener('click', () => {
        // 1. Mostrar contenido
        sorpresaDiv.style.display = 'block';
        
        // 2. Cambiar botón
        btnRevelar.textContent = '¡Te Amo! ❤️';
        btnRevelar.style.pointerEvents = 'none'; // Evitar doble click
        
        // 3. Iniciar Lluvia de Corazones
        createHeartRain();

        // 4. Iniciar Carrusel (Si hay fotos)
        if (totalSlides > 0) {
            setInterval(nextSlide, 3000); // Cambia cada 3 segundos
        }
    });

    // Función: Cambiar slide
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].classList.add('active');
    }

    // Función: Lluvia de corazones
    function createHeartRain() {
        const heartSymbols = ['❤️', '💖', '💕', '🥰', '🌹', '✨'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('bg-heart');
                heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
                
                // Posición aleatoria
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
                
                // Duración aleatoria de caída
                heart.style.animation = `floatDown ${Math.random() * 3 + 2}s linear forwards`;
                
                document.body.appendChild(heart);
                
                // Limpiar después de caer
                setTimeout(() => { heart.remove() }, 5000);
            }, i * 100);
        }
    }

    // Agregar animación CSS para la caída desde JS si no existe
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes floatDown {
            0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});