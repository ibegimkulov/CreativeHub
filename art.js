// Основные функции для художественной мастерской
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций
    initMobileMenu();
    initSmoothScrolling();
    initScrollAnimations();
    initGalleryFilter();
    initPaintEffects();
    initBrushAnimations();
    initFormValidation();
    initParallaxEffects();
    initColorPalette();
    initPaintSplatters();
});

// Мобильное меню
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

// Плавная прокрутка
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Анимации при прокрутке
function initScrollAnimations() {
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

    // Наблюдение за элементами для анимации
    document.querySelectorAll('.gallery-item, .service-card, .artist-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
}

// Фильтрация галереи
function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Убираем активный класс со всех кнопок
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Эффекты краски
function initPaintEffects() {
    // Создаем случайные брызги краски при движении мыши
    let isPainting = false;
    
    document.addEventListener('mousemove', (e) => {
        if (isPainting && Math.random() > 0.8) {
            createPaintSplatter(e.clientX, e.clientY);
        }
    });

    document.addEventListener('mousedown', () => {
        isPainting = true;
    });

    document.addEventListener('mouseup', () => {
        isPainting = false;
    });

    // Создание брызг краски при клике
    document.addEventListener('click', (e) => {
        if (e.target.closest('.btn') || e.target.closest('.gallery-item')) {
            createPaintSplatter(e.clientX, e.clientY);
        }
    });
}

// Создание брызги краски
function createPaintSplatter(x, y) {
    const splatter = document.createElement('div');
    splatter.className = 'dynamic-splatter';
    
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    splatter.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: ${Math.random() * 20 + 10}px;
        height: ${Math.random() * 20 + 10}px;
        background: ${randomColor};
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.8;
        transform: scale(0);
        animation: splatterAppear 0.6s ease-out forwards;
    `;

    document.body.appendChild(splatter);

    // Удаляем брызгу через некоторое время
    setTimeout(() => {
        splatter.style.animation = 'splatterDisappear 0.8s ease-in forwards';
        setTimeout(() => {
            if (splatter.parentNode) {
                splatter.parentNode.removeChild(splatter);
            }
        }, 800);
    }, 1000);
}

// Анимации кистей
function initBrushAnimations() {
    // Анимация мазков кисти в фоне
    const brushStrokes = document.querySelectorAll('.brush-stroke');
    
    brushStrokes.forEach((stroke, index) => {
        stroke.addEventListener('mouseenter', () => {
            stroke.style.animation = 'brushStrokeHover 0.5s ease forwards';
        });
        
        stroke.addEventListener('mouseleave', () => {
            stroke.style.animation = 'float 20s ease-in-out infinite';
        });
    });

    // Анимация кисти в главной секции
    const brushTool = document.querySelector('.brush-tool');
    if (brushTool) {
        brushTool.addEventListener('mouseenter', () => {
            brushTool.style.animation = 'brushPaint 1s ease-in-out infinite';
        });
        
        brushTool.addEventListener('mouseleave', () => {
            brushTool.style.animation = 'brushPaint 4s ease-in-out infinite';
        });
    }
}

// Валидация формы
function initFormValidation() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const name = formData.get('name') || form.querySelector('input[type="text"]').value;
            const email = formData.get('email') || form.querySelector('input[type="email"]').value;
            const message = formData.get('message') || form.querySelector('textarea').value;
            
            if (name && email && message) {
                showNotification('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.', 'success');
                form.reset();
                
                // Создаем эффект краски при отправке
                createPaintSplatter(window.innerWidth / 2, window.innerHeight / 2);
            } else {
                showNotification('Пожалуйста, заполните все поля формы.', 'error');
            }
        });
    }
}

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #4ecdc4, #96ceb4)' : 'linear-gradient(45deg, #ff6b6b, #feca57)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 600;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Показываем уведомление
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Скрываем и удаляем
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Параллакс эффекты
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.brush-stroke, .floating-palette');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Интерактивная палитра цветов
function initColorPalette() {
    const paletteColors = document.querySelectorAll('.palette-color');
    
    paletteColors.forEach((color, index) => {
        color.addEventListener('click', () => {
            // Создаем эффект выбранного цвета
            color.style.animation = 'colorSelect 0.6s ease forwards';
            
            // Меняем цвет фона страницы на короткое время
            const originalBg = document.body.style.background;
            document.body.style.background = `linear-gradient(135deg, ${color.style.getPropertyValue('--color')}20, ${color.style.getPropertyValue('--color')}10)`;
            
            setTimeout(() => {
                document.body.style.background = originalBg;
                color.style.animation = 'paletteFloat 4s ease-in-out infinite';
            }, 600);
            
            // Создаем брызги краски
            createPaintSplatter(color.offsetLeft + 10, color.offsetTop + 10);
        });
        
        // Добавляем интерактивность при наведении
        color.addEventListener('mouseenter', () => {
            color.style.transform = 'scale(1.5) rotate(180deg)';
            color.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.4)';
        });
        
        color.addEventListener('mouseleave', () => {
            color.style.transform = 'scale(1) rotate(0deg)';
            color.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
        });
    });
}

// Анимация брызг краски
function initPaintSplatters() {
    const splatters = document.querySelectorAll('.paint-splatter');
    
    splatters.forEach((splatter, index) => {
        // Добавляем интерактивность
        splatter.addEventListener('mouseenter', () => {
            splatter.style.animation = 'splatterPulse 0.5s ease forwards';
        });
        
        splatter.addEventListener('mouseleave', () => {
            splatter.style.animation = 'splatterFloat 8s ease-in-out infinite';
        });
        
        // Создаем случайные брызги вокруг
        if (Math.random() > 0.7) {
            setTimeout(() => {
                createMiniSplatter(splatter);
            }, Math.random() * 5000);
        }
    });
}

// Создание мини-брызг
function createMiniSplatter(parentSplatter) {
    const miniSplatter = document.createElement('div');
    miniSplatter.className = 'mini-splatter';
    
    const rect = parentSplatter.getBoundingClientRect();
    const x = rect.left + Math.random() * rect.width;
    const y = rect.top + Math.random() * rect.height;
    
    miniSplatter.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: ${Math.random() * 15 + 5}px;
        height: ${Math.random() * 15 + 5}px;
        background: ${getComputedStyle(parentSplatter).background};
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        opacity: 0.6;
        transform: scale(0);
        animation: miniSplatterAppear 1s ease-out forwards;
    `;
    
    document.body.appendChild(miniSplatter);
    
    setTimeout(() => {
        miniSplatter.style.animation = 'miniSplatterDisappear 0.8s ease-in forwards';
        setTimeout(() => {
            if (miniSplatter.parentNode) {
                miniSplatter.parentNode.removeChild(miniSplatter);
            }
        }, 800);
    }, 2000);
}

// Добавляем CSS анимации динамически
const style = document.createElement('style');
style.textContent = `
    @keyframes splatterAppear {
        to { transform: scale(1); opacity: 0.8; }
    }
    
    @keyframes splatterDisappear {
        to { transform: scale(0); opacity: 0; }
    }
    
    @keyframes brushStrokeHover {
        to { transform: rotate(-15deg) translateY(-30px) scale(1.2); }
    }
    
    @keyframes colorSelect {
        0% { transform: scale(1) rotate(0deg); }
        50% { transform: scale(2) rotate(180deg); }
        100% { transform: scale(1) rotate(360deg); }
    }
    
    @keyframes splatterPulse {
        0% { transform: scale(1) rotate(0deg); }
        50% { transform: scale(1.3) rotate(180deg); }
        100% { transform: scale(1) rotate(360deg); }
    }
    
    @keyframes miniSplatterAppear {
        to { transform: scale(1); opacity: 0.6; }
    }
    
    @keyframes miniSplatterDisappear {
        to { transform: scale(0); opacity: 0; }
    }
    
    .dynamic-splatter {
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
    }
    
    .mini-splatter {
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
    }
`;

document.head.appendChild(style);

// Дополнительные интерактивные эффекты
document.addEventListener('DOMContentLoaded', () => {
    // Эффект волн при движении мыши
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Создаем волновой эффект на мазках кисти
        document.querySelectorAll('.brush-stroke').forEach((stroke, index) => {
            const rect = stroke.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const distance = Math.sqrt(
                Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2)
            );
            
            if (distance < 200) {
                const intensity = (200 - distance) / 200;
                stroke.style.filter = `blur(${intensity * 2}px) brightness(${1 + intensity * 0.3})`;
            } else {
                stroke.style.filter = 'none';
            }
        });
    });
    
    // Эффект частиц при прокрутке
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        
        scrollTimeout = setTimeout(() => {
            if (Math.random() > 0.7) {
                createPaintSplatter(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight
                );
            }
        }, 100);
    });
});

// Анимация загрузки страницы
window.addEventListener('load', () => {
    // Создаем эффект появления элементов
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        
        // Запускаем анимацию мазков кисти
        document.querySelectorAll('.brush-stroke').forEach((stroke, index) => {
            setTimeout(() => {
                stroke.style.animation = 'float 20s ease-in-out infinite';
            }, index * 200);
        });
        
        // Запускаем анимацию палитры
        document.querySelectorAll('.palette-color').forEach((color, index) => {
            setTimeout(() => {
                color.style.animation = 'paletteFloat 4s ease-in-out infinite';
            }, index * 100);
        });
    }, 100);
});