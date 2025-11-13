// Municipalidad - Trámites y Servicios
// Script completo con todas las funcionalidades

document.addEventListener('DOMContentLoaded', function() {
    // ===== VARIABLES GLOBALES =====
    const mobileMenu = document.querySelector('.mobile-menu');
    const nav = document.querySelector('.nav');
    const dropdowns = document.querySelectorAll('.dropdown');
    const header = document.querySelector('.header');
    const mensajeForm = document.getElementById('mensajeForm');
    
    // ===== CONFIGURACIÓN INICIAL =====
    initApp();

    function initApp() {
        setupMobileMenu();
        setupDropdowns();
        setupSmoothScrolling();
        setupStickyHeader();
        setupFormSubmission();
        setupAnimations();
        setupActiveNav();
        updateFooterYear();
    }

    // ===== MENÚ MÓVIL =====
    function setupMobileMenu() {
        if (!mobileMenu) return;
        
        mobileMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.classList.toggle('active');
            this.classList.toggle('active');
            
            // Cerrar todos los dropdowns al abrir/cerrar menú móvil
            if (nav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
        });

        // Cerrar menú al hacer click fuera
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.nav') && !e.target.closest('.mobile-menu')) {
                nav.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Prevenir cierre al hacer click dentro del menú
        nav.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // ===== DROPDOWNS MEJORADOS =====
    function setupDropdowns() {
        dropdowns.forEach(dropdown => {
            const dropdownLink = dropdown.querySelector('.nav-link');
            const dropdownContent = dropdown.querySelector('.dropdown-content');
            
            if (!dropdownLink || !dropdownContent) return;

            // Evento para desktop (hover)
            dropdown.addEventListener('mouseenter', function() {
                if (window.innerWidth > 768) {
                    openDropdown(dropdown);
                }
            });

            dropdown.addEventListener('mouseleave', function(e) {
                if (window.innerWidth > 768) {
                    // Verificar que el mouse no esté sobre el dropdown
                    const relatedTarget = e.relatedTarget;
                    if (!dropdown.contains(relatedTarget)) {
                        closeDropdown(dropdown);
                    }
                }
            });

            // Evento para móviles (click)
            dropdownLink.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const isActive = dropdown.classList.contains('active');
                    
                    // Cerrar todos los dropdowns primero
                    closeAllDropdowns();
                    
                    // Abrir el actual si no estaba activo
                    if (!isActive) {
                        openDropdown(dropdown);
                    }
                }
            });

            // Prevenir cierre al hacer click dentro del dropdown
            dropdownContent.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        });

        // Cerrar dropdowns al hacer click fuera
        document.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                closeAllDropdowns();
            }
        });

        // Cerrar dropdowns al cambiar tamaño de ventana
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeAllDropdowns();
            }
        });
    }

    function openDropdown(dropdown) {
        dropdown.classList.add('active');
    }

    function closeDropdown(dropdown) {
        dropdown.classList.remove('active');
    }

    function closeAllDropdowns() {
        dropdowns.forEach(dropdown => {
            closeDropdown(dropdown);
        });
    }

    // ===== SCROLL SUAVE =====
    function setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || !targetId) return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar menús en móviles
                    if (window.innerWidth <= 768) {
                        nav.classList.remove('active');
                        mobileMenu.classList.remove('active');
                        closeAllDropdowns();
                        document.body.style.overflow = '';
                    }
                    
                    // Actualizar URL sin recargar la página
                    history.pushState(null, null, targetId);
                }
            });
        });
    }

    // ===== HEADER STICKY =====
    function setupStickyHeader() {
        if (!header) return;
        
        let lastScrollY = window.scrollY;
        const scrollThreshold = 100;
        
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            
            // Efecto de aparición/desaparición
            if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            // Cambio de estilo al hacer scroll
            if (currentScrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.backdropFilter = 'blur(10px)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(5px)';
                header.style.boxShadow = '0 1px 0 rgba(46, 125, 50, 0.1)';
            }
            
            lastScrollY = currentScrollY;
        });
    }

    // ===== FORMULARIO DE CONTACTO =====
    function setupFormSubmission() {
        if (!mensajeForm) return;
        
        mensajeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const formData = new FormData(this);
            const nombre = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const oficina = this.querySelector('select').value;
            const mensaje = this.querySelector('textarea').value;
            
            // Validación básica
            if (!nombre || !email || !oficina || !mensaje) {
                showNotification('Por favor, completa todos los campos requeridos.', 'warning');
                return;
            }
            
            // Validación de email
            if (!isValidEmail(email)) {
                showNotification('Por favor, ingresa un correo electrónico válido.', 'warning');
                return;
            }
            
            // Simular envío (en un caso real, aquí iría una petición AJAX)
            simulateFormSubmission({
                nombre,
                email,
                oficina,
                mensaje
            });
        });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function simulateFormSubmission(data) {
        // Mostrar estado de carga
        const submitBtn = mensajeForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        // Simular delay de red
        setTimeout(() => {
            // Mostrar notificación de éxito
            showNotification(`¡Gracias ${data.nombre}! Tu mensaje ha sido enviado a la oficina de ${data.oficina}. Te contactaremos al correo ${data.email} pronto.`, 'success');
            
            // Restaurar botón
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Resetear formulario
            mensajeForm.reset();
            
            // Enviar evento a Google Analytics (si está configurado)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    'event_category': 'contact',
                    'event_label': data.oficina
                });
            }
        }, 2000);
    }

    // ===== SISTEMA DE NOTIFICACIONES =====
    function showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        // Iconos según el tipo
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${icons[type] || 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close" aria-label="Cerrar notificación">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Añadir estilos
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
            border-left: 4px solid ${getNotificationColor(type)};
            z-index: 10000;
            transform: translateX(400px);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            max-width: 400px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        `;
        
        document.body.appendChild(notification);
        
        // Animar entrada
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });
        
        // Configurar botón de cierre
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Auto-remover después de 5 segundos
        const autoRemoveTimer = setTimeout(() => {
            closeNotification(notification);
        }, 5000);
        
        // Pausar auto-remover al hacer hover
        notification.addEventListener('mouseenter', () => {
            clearTimeout(autoRemoveTimer);
        });
        
        notification.addEventListener('mouseleave', () => {
            setTimeout(() => {
                closeNotification(notification);
            }, 3000);
        });
    }

    function getNotificationColor(type) {
        const colors = {
            success: '#4caf50',
            error: '#f44336',
            warning: '#ff9800',
            info: '#2196f3'
        };
        return colors[type] || '#2196f3';
    }

    function closeNotification(notification) {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }

    // ===== ANIMACIONES AL SCROLL =====
    function setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Animación escalonada para elementos en grid
                    if (entry.target.classList.contains('tramite-card') || 
                        entry.target.classList.contains('quick-card') ||
                        entry.target.classList.contains('oficina-item')) {
                        const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                        entry.target.style.transitionDelay = `${delay}ms`;
                    }
                }
            });
        }, observerOptions);
        
        // Observar elementos para animación
        const elementsToAnimate = document.querySelectorAll(
            '.tramite-card, .quick-card, .area-header, .oficina-item, .section-header'
        );
        
        elementsToAnimate.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // ===== NAVEGACIÓN ACTIVA =====
    function setupActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (sections.length === 0 || navLinks.length === 0) return;
        
        function updateActiveNavLink() {
            const scrollY = window.pageYOffset;
            const headerHeight = header ? header.offsetHeight : 0;
            
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionId = section.getAttribute('id');
                
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    currentSection = sectionId;
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        }
        
        window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
        updateActiveNavLink(); // Ejecutar una vez al cargar
    }

    // ===== UTILIDADES =====
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    function updateFooterYear() {
        const footerYear = document.querySelector('.footer-bottom p');
        if (footerYear) {
            const currentYear = new Date().getFullYear();
            footerYear.innerHTML = `&copy; ${currentYear} Municipalidad. Todos los derechos reservados.`;
        }
    }

    // ===== MEJORAS ADICIONALES =====
    
    // Preload de imágenes (si las hay)
    function preloadImages() {
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
            img.src = img.getAttribute('data-src');
        });
    }

    // Manejo de errores global
    window.addEventListener('error', function(e) {
        console.error('Error en la aplicación:', e.error);
        // En producción, podrías enviar esto a un servicio de monitoreo
    });

    // Optimización de performance
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Recalcular elementos que dependen del viewport
            closeAllDropdowns();
        }, 250);
    });

    // Carga progresiva
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Remover spinner de carga si existe
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.display = 'none';
        }
    });

    // ===== FEATURES ADICIONALES =====
    
    // Buscador de trámites (si se implementa en el futuro)
    function setupSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;
        
        searchInput.addEventListener('input', throttle(function(e) {
            const searchTerm = e.target.value.toLowerCase().trim();
            const tramiteCards = document.querySelectorAll('.tramite-card');
            
            tramiteCards.forEach(card => {
                const cardText = card.textContent.toLowerCase();
                const cardTitle = card.querySelector('h3').textContent.toLowerCase();
                
                if (searchTerm === '' || cardText.includes(searchTerm) || cardTitle.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.opacity = '0.3';
                }
            });
        }, 300));
    }

    // Contador de visitas (ejemplo)
    function setupVisitCounter() {
        if (typeof Storage !== 'undefined') {
            let visitCount = localStorage.getItem('visitCount') || 0;
            visitCount = parseInt(visitCount) + 1;
            localStorage.setItem('visitCount', visitCount);
            
            // Podrías mostrar esto en algún lugar
            console.log(`Visitas a la página: ${visitCount}`);
        }
    }

    // Inicializar features adicionales
    setupSearch();
    setupVisitCounter();
    preloadImages();

    // ===== DEBUG =====
    console.log('✅ Aplicación municipal cargada correctamente');
    console.log('📞 Contacto: Sanjuandeiscos2023@gmail.com');
    console.log('🕒 Horario: Lunes a Viernes 8:00 am - 5:00 pm');
});

// ===== POLYFILLS PARA COMPATIBILIDAD =====

// Polyfill para IntersectionObserver
if (!window.IntersectionObserver) {
    console.warn('IntersectionObserver no soportado, cargando polyfill...');
    // Aquí iría la carga del polyfill
}

// Polyfill para smooth scrolling
if (!('scrollBehavior' in document.documentElement.style)) {
    console.warn('Scroll behavior no soportado, cargando polyfill...');
    // Aquí iría la carga del polyfill
}

// ===== SERVICE WORKER (OPCIONAL) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registrado con éxito: ', registration.scope);
            })
            .catch(function(error) {
                console.log('Error registrando ServiceWorker: ', error);
            });
    });
}

// ===== MANIFEST PWA (OPCIONAL) =====
// Asegurarse de que el manifest esté cargado
const manifestLink = document.querySelector('link[rel="manifest"]');
if (!manifestLink) {
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = '/manifest.json';
    document.head.appendChild(link);
}

// ===== OFFLINE DETECTION =====
window.addEventListener('online', function() {
    showNotification('Conexión restaurada', 'success');
});

window.addEventListener('offline', function() {
    showNotification('Estás sin conexión. Algunas funciones pueden no estar disponibles.', 'warning');
});

// ===== COMPARTIR EN REDES SOCIALES =====
function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: 'Trámites Municipales',
            text: 'Encuentra todos los trámites municipales en un solo lugar',
            url: window.location.href
        })
        .then(() => console.log('Contenido compartido exitosamente'))
        .catch((error) => console.log('Error al compartir:', error));
    } else {
        // Fallback para navegadores que no soportan Web Share API
        showNotification('Copia el enlace para compartir: ' + window.location.href, 'info');
    }
}

// ===== ACCESIBILIDAD =====

// Mejorar navegación por teclado
document.addEventListener('keydown', function(e) {
    // Escape cierra todos los menús
    if (e.key === 'Escape') {
        document.querySelector('.nav').classList.remove('active');
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
    
    // Navegación por tabs en dropdowns
    if (e.key === 'Tab' && document.querySelector('.dropdown.active')) {
        const activeDropdown = document.querySelector('.dropdown.active');
        const dropdownLinks = activeDropdown.querySelectorAll('a');
        const firstLink = dropdownLinks[0];
        const lastLink = dropdownLinks[dropdownLinks.length - 1];
        
        if (e.shiftKey && document.activeElement === firstLink) {
            e.preventDefault();
            lastLink.focus();
        } else if (!e.shiftKey && document.activeElement === lastLink) {
            e.preventDefault();
            firstLink.focus();
        }
    }
});

// High contrast mode
function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    const isActive = document.body.classList.contains('high-contrast');
    localStorage.setItem('highContrast', isActive);
    showNotification(isActive ? 'Modo alto contraste activado' : 'Modo alto contraste desactivado', 'info');
}

// Cargar preferencias de accesibilidad
window.addEventListener('load', function() {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
});

// ===== EXPORTAR FUNCIONES GLOBALES =====
window.sharePage = sharePage;
window.toggleHighContrast = toggleHighContrast;