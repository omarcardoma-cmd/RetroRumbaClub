// Configuración de música de fondo
const musicTracks = [
    {
        name: "Retro Rumba Mix",
        url: "Audio1.mp3"
    }
];

let currentTrackIndex = 0;
let isPlaying = false;
let audio = null;

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeMusic();
    initializeNavigation();
    initializeAnimations();
    initializeReservations();
    initializeScrollEffects();
    
    // Intentar reproducir música automáticamente después de un breve delay
    setTimeout(() => {
        attemptAutoPlay();
    }, 2000);
});

// Sistema de música de fondo
function initializeMusic() {
    const musicPrompt = document.getElementById('musicPrompt');
    const musicControls = document.getElementById('musicControls');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    // Precargar la primera canción
    loadTrack(0);
    
    if (musicPrompt) {
        musicPrompt.addEventListener('click', () => {
            attemptAutoPlay();
            // Ocultar prompt y mostrar controles
            musicPrompt.style.display = 'none';
            musicControls.style.display = 'flex';
        });
    }
    
    if (playBtn) {
        playBtn.addEventListener('click', playMusic);
    }
    
    if (pauseBtn) {
        pauseBtn.addEventListener('click', pauseMusic);
    }
    
    if (stopBtn) {
        stopBtn.addEventListener('click', stopMusic);
    }
    
    // Agregar event listeners para intentar reproducción automática
    document.addEventListener('click', attemptAutoPlay);
    document.addEventListener('keydown', attemptAutoPlay);
    document.addEventListener('scroll', attemptAutoPlay);
}

// Función para intentar reproducción automática
function attemptAutoPlay() {
    if (!isPlaying && audio) {
        audio.play().then(() => {
            isPlaying = true;
            updateMusicControls();
            console.log('Música iniciada automáticamente');
            
            // Ocultar prompt y mostrar controles
            const musicPrompt = document.getElementById('musicPrompt');
            const musicControls = document.getElementById('musicControls');
            if (musicPrompt && musicControls) {
                musicPrompt.style.display = 'none';
                musicControls.style.display = 'flex';
            }
            
            // Remover los event listeners una vez que se reproduzca
            document.removeEventListener('click', attemptAutoPlay);
            document.removeEventListener('keydown', attemptAutoPlay);
            document.removeEventListener('scroll', attemptAutoPlay);
        }).catch(error => {
            console.log('No se pudo reproducir automáticamente:', error);
        });
    }
}

// Función para actualizar los controles de música
function updateMusicControls() {
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    
    if (isPlaying) {
        if (playBtn) playBtn.style.display = 'none';
        if (pauseBtn) pauseBtn.style.display = 'flex';
    } else {
        if (playBtn) playBtn.style.display = 'flex';
        if (pauseBtn) pauseBtn.style.display = 'none';
    }
}

// Función para reproducir música
function playMusic() {
    if (audio && !isPlaying) {
        audio.play().then(() => {
            isPlaying = true;
            updateMusicControls();
            console.log('Música iniciada');
        }).catch(error => {
            console.log('Error reproduciendo música:', error);
            showMusicError();
        });
    }
}

// Función para pausar música
function pauseMusic() {
    if (audio && isPlaying) {
        audio.pause();
        isPlaying = false;
        updateMusicControls();
        console.log('Música pausada');
    }
}

// Función para detener música
function stopMusic() {
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
        isPlaying = false;
        updateMusicControls();
        console.log('Música detenida');
    }
}

function loadTrack(index) {
    if (audio) {
        audio.pause();
        audio = null;
    }
    
    audio = new Audio(musicTracks[index].url);
    audio.loop = true;
    audio.volume = 0.3;
    
    audio.addEventListener('loadeddata', () => {
        console.log(`Cargada: ${musicTracks[index].name}`);
    });
    
    audio.addEventListener('error', () => {
        console.log('Error cargando Audio1.mp3. Verifica que el archivo esté en la misma carpeta que el sitio web.');
        showMusicError();
    });
}

// Función toggleMusic eliminada - ahora usamos playMusic() y pauseMusic() por separado

function showMusicError() {
    const musicPrompt = document.getElementById('musicPrompt');
    if (musicPrompt) {
        musicPrompt.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>Música No Disponible</span>';
        musicPrompt.style.background = 'linear-gradient(135deg, #6B7280, #9CA3AF)';
    }
}

// Navegación móvil
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Smooth scroll para enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animaciones y efectos visuales
function initializeAnimations() {
    // Animación de la bola de disco
    const discoBall = document.querySelector('.disco-ball');
    if (discoBall) {
        discoBall.addEventListener('click', () => {
            discoBall.style.animation = 'rotate 2s linear infinite';
            setTimeout(() => {
                discoBall.style.animation = 'rotate 10s linear infinite';
            }, 2000);
        });
    }
    
    // Efectos de hover en las tarjetas
    const retroCards = document.querySelectorAll('.retro-card');
    retroCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efectos de hover en elementos de galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05) rotate(2deg)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Efectos de hover en eventos
    const eventoCards = document.querySelectorAll('.evento-card');
    eventoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.boxShadow = '0 20px 40px rgba(139, 92, 246, 0.3)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
    });
}

// Sistema de reservas
function initializeReservations() {
    const reservaForm = document.querySelector('.reserva-form');
    
    if (reservaForm) {
        reservaForm.addEventListener('submit', handleReservation);
    }
}

function handleReservation(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reservationData = {
        nombre: formData.get('nombre'),
        telefono: formData.get('telefono'),
        fecha: formData.get('fecha'),
        hora: formData.get('hora'),
        personas: formData.get('personas'),
        comentarios: formData.get('comentarios')
    };
    
    // Validar datos
    if (!reservationData.nombre || !reservationData.telefono || !reservationData.fecha || !reservationData.hora || !reservationData.personas) {
        showNotification('Por favor, completa todos los campos obligatorios.', 'error');
        return;
    }
    
    // Simular envío de reserva
    showNotification('¡Reserva enviada! Te contactaremos pronto para confirmar.', 'success');
    
    // Limpiar formulario
    e.target.reset();
    
    // Aquí se enviaría la reserva al servidor
    console.log('Datos de reserva:', reservationData);
}

function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10B981, #059669)' : type === 'error' ? 'linear-gradient(135deg, #EF4444, #DC2626)' : 'linear-gradient(135deg, #3B82F6, #2563EB)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Efectos de scroll
function initializeScrollEffects() {
    // Intersection Observer para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    const animatedElements = document.querySelectorAll('.section, .menu-category, .evento-card, .gallery-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Efecto parallax en el hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const discoBall = document.querySelector('.disco-ball');
        
        if (hero && discoBall) {
            discoBall.style.transform = `rotate(${scrolled * 0.5}deg)`;
        }
    });
}

// Efectos de partículas flotantes
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${Math.random() > 0.5 ? '#8B5CF6' : '#EC4899'};
            border-radius: 50%;
            pointer-events: none;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
}

// Inicializar partículas cuando la página esté cargada
window.addEventListener('load', () => {
    createFloatingParticles();
});

// Efectos de teclado para la música
document.addEventListener('keydown', (e) => {
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        if (e.code === 'Space') {
            e.preventDefault();
            if (isPlaying) {
                pauseMusic();
            } else {
                playMusic();
            }
        } else if (e.code === 'KeyS') {
            e.preventDefault();
            stopMusic();
        }
    }
});

// Función para reiniciar la canción
function restartTrack() {
    if (audio) {
        audio.currentTime = 0;
        if (isPlaying) {
            audio.play();
        }
    }
}
