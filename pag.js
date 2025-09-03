
document.addEventListener('DOMContentLoaded', function() {
    
    initNavigation();
    initAnimations();
    initTypewriter();
    initSkillBars();
    initContactForm();
    initScrollEffects();
});


function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link[data-scroll]');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-links');
    
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            
            const offsetTop = targetSection.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    
    function toggleMobileMenu() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
    
    navToggle.addEventListener('click', toggleMobileMenu);
    
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-container') && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
}


function initAnimations() {
    const animatedElements = document.querySelectorAll('.animate-element');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
            
                if (entry.target.classList.contains('skill-progress')) {
                    const width = entry.target.getAttribute('data-width');
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 300);
                }
            }
        });
    }, observerOptions);
    
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}


function initTypewriter() {
    const typewriterElement = document.querySelector('.typewriter');
    if (!typewriterElement) return;
    
    const originalText = typewriterElement.textContent;
    typewriterElement.textContent = '';
    typewriterElement.style.width = originalText.length + 'ch';
    typewriterElement.style.borderRight = '2px solid ' + getComputedStyle(document.documentElement).getPropertyValue('--primary');
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            typewriterElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            typewriterElement.style.borderRight = 'none';
        }
    };
    
    
    setTimeout(typeWriter, 1000);
}


function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        bar.style.width = '0';
    });
}


function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.querySelector('span').textContent;
        const originalIcon = submitBtn.innerHTML;
        
        submitBtn.querySelector('span').textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        
        setTimeout(() => {
            
            showNotification('¡Mensaje enviado con éxito! Te contactaré pronto.', 'success');
            
            
            contactForm.reset();
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.innerHTML = originalIcon;
            submitBtn.disabled = false;
        }, 2000);
    });
}


function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '8px';
    notification.style.color = 'white';
    notification.style.fontWeight = '500';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.15)';
    notification.style.transform = 'translateY(100px)';
    notification.style.opacity = '0';
    notification.style.transition = 'all 0.3s ease';
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(90deg, #34A853, #2E8B47)';
    } else {
        notification.style.background = 'linear-gradient(90deg, #EA4335, #D32F2F)';
    }
    
    document.body.appendChild(notification);
    
    
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    }, 100);
    
    
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        
        
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}


function initScrollEffects() {
    
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        
        const sections = document.querySelectorAll('.section');
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });
        
        const navLinks = document.querySelectorAll('.nav-link[data-scroll]');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
        
        
        const scrolled = window.pageYOffset;
        const homeImage = document.querySelector('.image-container');
        
        if (homeImage) {
            homeImage.style.transform = `perspective(1000px) rotateY(-5deg) translateY(${scrolled * 0.05}px)`;
        }
        
        
        const elementsToAnimate = document.querySelectorAll('.animate-element');
        elementsToAnimate.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                el.classList.add('is-visible');
                
                
                if (el.classList.contains('skill-progress')) {
                    const width = el.getAttribute('data-width');
                    setTimeout(() => {
                        el.style.width = width;
                    }, 300);
                }
            }
        });
    });
    
    
    window.addEventListener('scroll', function() {
        const scrollIndicator = document.querySelector('.hero-scroll');
        if (scrollIndicator && window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.visibility = 'hidden';
        } else if (scrollIndicator) {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.visibility = 'visible';
        }
    });
}


function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(el => {
        const tooltipText = el.getAttribute('data-tooltip');
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = tooltipText;
        
        el.appendChild(tooltip);
        
        el.addEventListener('mouseenter', function() {
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
            tooltip.style.transform = 'translateY(-10px)';
        });
        
        el.addEventListener('mouseleave', function() {
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
            tooltip.style.transform = 'translateY(0)';
        });
    });
}


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTooltips);
} else {
    initTooltips();
}
