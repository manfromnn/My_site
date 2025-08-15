// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Фиксация шапки
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (!header) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
    } else {
        header.style.boxShadow = 'none';
        header.classList.remove('hidden');
    }
    
    lastScrollTop = scrollTop;
    animateOnScroll();
});

// Обработка формы
const contactForm = document.getElementById('feedback-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[name="name"]');
        const email = contactForm.querySelector('input[name="email"]');
        const message = contactForm.querySelector('textarea[name="message"]');
        
        if (!name.value || !email.value || !message.value) {
            alert('Пожалуйста, заполните все обязательные поля');
            return;
        }
        
        const formData = new FormData(contactForm);
        
        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
                contactForm.reset();
            } else {
                alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже.');
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже.');
        });
    });
}

// Управление модальными окнами
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    resetModalTabs(modalId);
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
}

// Функция сброса вкладок
function resetModalTabs(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    const subSections = modal.querySelectorAll('.sub-section');
    subSections.forEach(section => {
        section.style.display = 'none';
    });
    
    if (subSections.length > 0) {
        subSections[0].style.display = 'block';
        const content = subSections[0].querySelector('.sub-section-content');
        if (content) content.style.display = 'block';
    }
    
    const buttons = modal.querySelectorAll('.modal-nav-btn');
    buttons.forEach((btn, index) => {
        btn.classList.toggle('active', index === 0);
    });
}

// Закрытие модального окна
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal();
    }
});

// Функция для показа подразделов
function showSubSection(sectionId, btn) {
    const modalContent = btn.closest('.modal-text-content');
    if (!modalContent) return;
    
    modalContent.querySelectorAll('.sub-section').forEach(section => {
        section.style.display = 'none';
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        const content = targetSection.querySelector('.sub-section-content');
        if (content) content.style.display = 'block';
    }
    
    const nav = btn.closest('.modal-nav');
    if (nav) {
        nav.querySelectorAll('.modal-nav-btn').forEach(b => {
            b.classList.remove('active');
        });
        btn.classList.add('active');
    }
}

// Функция для переключения подразделов по заголовку
function toggleSubSection(header) {
    const section = header.closest('.sub-section');
    if (!section) return;
    
    const content = section.querySelector('.sub-section-content');
    const icon = header.querySelector('i');
    
    if (content.style.display === 'block') {
        content.style.display = 'none';
        if (icon) icon.style.transform = 'rotate(0deg)';
    } else {
        content.style.display = 'block';
        if (icon) icon.style.transform = 'rotate(180deg)';
    }
}

// Лайтбокс галереи
let currentImageIndex = 0;
const galleryImages = [];

function openLightbox(src, caption, clickedImg) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    
    galleryImages.length = 0;
    const gallery = clickedImg.closest('.modal-gallery');
    if (gallery) {
        gallery.querySelectorAll('img').forEach(img => {
            galleryImages.push({
                src: img.src,
                caption: img.alt
            });
        });
        currentImageIndex = Array.from(gallery.querySelectorAll('img')).indexOf(clickedImg);
    }
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function changeImage(direction) {
    if (galleryImages.length === 0) return;
    
    currentImageIndex = (currentImageIndex + direction + galleryImages.length) % galleryImages.length;
    
    const img = galleryImages[currentImageIndex];
    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox-caption').textContent = img.caption;
}

// Анимация при скролле
function animateOnScroll() {
    document.querySelectorAll('.section-title').forEach(title => {
        if (isElementInViewport(title)) {
            title.classList.add('animated');
        }
    });
    
    document.querySelectorAll('.service-card').forEach((card, index) => {
        if (isElementInViewport(card)) {
            setTimeout(() => {
                card.classList.add('animated');
            }, 150 * index);
        }
    });
    
    document.querySelectorAll('.portfolio-item').forEach((item, index) => {
        if (isElementInViewport(item)) {
            setTimeout(() => {
                item.classList.add('animated');
            }, 150 * index);
        }
    });
    
    const aboutSection = document.querySelector('.about');
    if (aboutSection && isElementInViewport(aboutSection)) {
        aboutSection.classList.add('animated');
    }
    
    const heroSection = document.querySelector('.hero');
    if (heroSection && isElementInViewport(heroSection)) {
        heroSection.classList.add('animated');
    }
    
    const contactSection = document.querySelector('.contact');
    if (contactSection && isElementInViewport(contactSection)) {
        contactSection.classList.add('animated');
    }
}

// Проверка видимости элемента
function isElementInViewport(el) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9 &&
        rect.bottom >= 0
    );
}

// Инициализация анимаций
window.addEventListener('load', function() {
    animateOnScroll();
    
    const heroSection = document.querySelector('.hero');
    if (heroSection) heroSection.classList.add('animated');
});

// Функции для карты
/* function openMapModal(element) {
    const mapId = element.getAttribute('data-map');
    const modal = document.getElementById('mapModal');
    
    
    document.querySelectorAll('.map-image').forEach(img => {
        img.style.display = 'none';
    });
    
    
    const targetImage = document.querySelector(`.map-image[data-map="${mapId}"]`);
    if (targetImage) {
        targetImage.style.display = 'block';
    }
    
    modal.style.display = 'flex';
}

function closeMapModal() {
    document.getElementById('mapModal').style.display = 'none';
} */

/* // Управление мобильным меню
function toggleMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    navContainer.classList.toggle('active');
}
 */
 
 function toggleMobileMenu() {
  const navContainer = document.querySelector('.nav-container');
  navContainer.classList.toggle('active');
  document.body.classList.toggle('no-scroll');
}

// Добавить закрытие при клике вне меню
document.addEventListener('click', (e) => {
  const navContainer = document.querySelector('.nav-container');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  
  if (navContainer.classList.contains('active') && 
      !navContainer.contains(e.target) && 
      e.target !== menuBtn) {
    navContainer.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }
});
 
// Закрытие меню при клике на ссылку
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-container').classList.remove('active');
    });
});

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('mapModal');
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeMapModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeMapModal();
        }
    });
    
    // Инициализация кликов по галерее
    document.querySelectorAll('.modal-gallery img').forEach(img => {
        img.addEventListener('click', function() {
            openLightbox(this.src, this.alt, this);
        });
    });
    
    // Инициализация аккордеонов
    document.querySelectorAll('.sub-section-header').forEach(header => {
        header.addEventListener('click', function() {
            toggleSubSection(this);
        });
    });
});

// Инициализация бегущей строки при загрузке
window.addEventListener('load', function() {
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        const items = marqueeTrack.querySelectorAll('.marquee-item');
        const duration = items.length * 3;
        marqueeTrack.style.animation = `marquee-scroll ${duration}s linear infinite`;
    }
});