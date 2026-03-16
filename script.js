// Ожидание загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Элементы прелоадера и контента
    const preloader = document.getElementById('preloader');
    const content = document.getElementById('content');

    // Имитация загрузки (можно убрать, если используется реальная загрузка)
    setTimeout(function() {
        // Скрываем прелоадер
        preloader.classList.add('hidden');

        // Показываем контент
        content.style.display = 'block';

        // Добавляем анимацию появления контента
        content.style.animation = 'fadeIn 1s ease forwards';

        // Добавляем стиль для анимации
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }, 3000); // 3 секунды - время показа анимации альпиниста

    // Мобильное меню
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navList = document.querySelector('.nav-list');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navList.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Закрытие мобильного меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navList.classList.remove('active');
            mobileMenuBtn.classList.remove('active');

            // Плавная прокрутка к секциям
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Подсветка активного раздела при прокрутке
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;

        // Получаем все секции
        const sections = document.querySelectorAll('section');

        // Для каждой секции проверяем, видна ли она
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Удаляем активный класс у всех ссылок
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });

                // Добавляем активный класс к соответствующей ссылке
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    });

    // Обработка формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Получаем данные формы
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // В реальном приложении здесь был бы код отправки данных на сервер
            // Для демонстрации просто показываем сообщение
            alert(`Спасибо, ${name}! Ваша заявка на услугу "${service}" принята. Мы перезвоним вам по номеру ${phone} в ближайшее время.`);

            // Сбрасываем форму
            contactForm.reset();

            // Прокручиваем к верху формы
            window.scrollTo({
                top: contactForm.offsetTop - 100,
                behavior: 'smooth'
            });
        });
    }

    // Анимация при скролле для карточек услуг
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками услуг и портфолио
    const serviceCards = document.querySelectorAll('.service-card');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    portfolioItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });

    // Имитация хода альпиниста при загрузке (дополнительная анимация)
    const climber = document.querySelector('.climber');
    if (climber) {
        // Добавляем небольшую случайность в анимацию
        setTimeout(() => {
            climber.style.animation = 'descend 2.8s ease-in-out forwards';
        }, 300);
    }
});