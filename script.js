// منتظر بارگذاری کامل DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // متغیرهای全局
    const navbar = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const sidebar = document.querySelector('.sidebar');
    const openSidebarBtn = document.getElementById('openSidebar');
    const closeSidebarBtn = document.querySelector('.close-sidebar');
    const backToTopBtn = document.getElementById('backToTop');
    const testimonialSlides = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const contactForm = document.getElementById('contactForm');
    const stats = document.querySelectorAll('.stat-number');
    
    let currentSlide = 0;
    
    // تغییر استایل نوار ناوبری هنگام اسکرول
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
            backToTopBtn.classList.add('active');
        } else {
            navbar.classList.remove('scrolled');
            backToTopBtn.classList.remove('active');
        }
        
        // انیمیشن شماره‌های آمار
        if (isElementInViewport(document.querySelector('.about-stats'))) {
            animateStats();
        }
    });
    
    // منوی همبرگر برای موبایل
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // بستن منو هنگام کلیک روی لینک‌ها
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // باز کردن سایدبار
    openSidebarBtn.addEventListener('click', function() {
        sidebar.classList.add('active');
    });
    
    // بستن سایدبار
    closeSidebarBtn.addEventListener('click', function() {
        sidebar.classList.remove('active');
    });
    
    // بستن سایدبار با کلیک خارج از آن
    document.addEventListener('click', function(event) {
        if (!sidebar.contains(event.target) && !openSidebarBtn.contains(event.target) && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });
    
    // دکمه بازگشت به بالا
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // اسلایدر نظرات مشتریان
    function showSlide(n) {
        testimonialSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        currentSlide = (n + testimonialSlides.length) % testimonialSlides.length;
        testimonialSlides[currentSlide].classList.add('active');
    }
    
    prevBtn.addEventListener('click', function() {
        showSlide(currentSlide - 1);
    });
    
    nextBtn.addEventListener('click', function() {
        showSlide(currentSlide + 1);
    });
    
    // تغییر خودکار اسلایدر هر 5 ثانیه
    setInterval(function() {
        showSlide(currentSlide + 1);
    }, 5000);
    
    // انیمیشن شماره‌های آمار
    function animateStats() {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000; // 2 ثانیه
            const step = target / (duration / 16); // 60 فریم در ثانیه
            
            let current = 0;
            const timer = setInterval(function() {
                current += step;
                if (current >= target) {
                    clearInterval(timer);
                    current = target;
                }
                stat.textContent = Math.floor(current);
            }, 16);
        });
        
        // حذف event listener پس از اجرای یکبار
        window.removeEventListener('scroll', animateStats);
    }
    
    // بررسی آیا المنت در viewport قرار دارد
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // انیمیشن برای کارت‌های خدمات هنگام اسکرول
    function animateOnScroll() {
        const serviceCards = document.querySelectorAll('.service-card');
        
        serviceCards.forEach(card => {
            if (isElementInViewport(card)) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    }
    
    // تنظیم اولیه برای انیمیشن کارت‌ها
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // افزودن event listener برای اسکرول
    window.addEventListener('scroll', animateOnScroll);
    
    // اجرای اولیه برای بررسی موقعیت
    animateOnScroll();
    
    // اعتبارسنجی فرم تماس
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // در اینجا کد ارسال فرم به سرور قرار می‌گیرد
            // برای نمونه یک پیام موفقیت نشان می‌دهیم
            
            alert('درخواست شما با موفقیت ارسال شد. در اسرع وقت با شما تماس خواهیم گرفت.');
            contactForm.reset();
            
            // بازنشانی labelها
            document.querySelectorAll('.form-group label').forEach(label => {
                label.style.top = '15px';
                label.style.fontSize = '1rem';
                label.style.color = 'var(--gray-color)';
                label.style.backgroundColor = '#f9f9f9';
            });
        });
    }
    
    // انیمیشن برای لینک‌های ناوبری
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // انیمیشن تایپ برای عنوان هیرو (اختیاری)
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // اگر می‌خواهید انیمیشن تایپ را فعال کنید، این خط را از کامنت خارج کنید
    // setTimeout(() => typeWriter(document.querySelector('.hero-title'), 'موسسه حقوقی عدالت گستر'), 500);
    
    // پارالاکس برای بخش هیرو
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - scrolled / 500;
        }
    });
    
    // انیمیشن برای شکل‌های شناور
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * 3}s`;
    });
    
    // افزودن افکت ripple به دکمه‌ها
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // استایل برای افکت ripple
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .btn {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
    
    console.log('وبسایت موسسه حقوقی عدالت گستر با موفقیت بارگذاری شد!');
});