
const navbar = document.querySelector('.navbar');
const navbarText = navbar.querySelectorAll('a, span, p');  
const img = document.querySelector('.img-logo'); 

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        
        
        navbarText.forEach(element => {
            element.style.color = 'white';
        });
        
        
        img.style.filter = 'brightness(0) invert(1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        
        // إعادة لون النص إلى اللون الافتراضي
        navbarText.forEach(element => {
            element.style.color = 'black'; 
        });
        
        
        img.style.filter = 'none';
    }
});


        
       
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        //Add Producet
        document.querySelectorAll('.product-card button').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                this.innerHTML = '<i class="fas fa-check"></i> تمت الإضافة';
                this.style.backgroundColor = '#4CAF50';
                
                setTimeout(() => {
                    this.innerHTML = 'إضافة للسلة';
                    this.style.backgroundColor = '#D4AF37';
                }, 2000);
            });
        });
        
        // Responsive
        function initMobileMenu() {
            const menuButton = document.querySelector('.md\\:hidden');
            const navLinks = document.querySelector('.md\\:flex');
            
            menuButton.addEventListener('click', function() {
                navLinks.classList.toggle('hidden');
                navLinks.classList.toggle('flex');
                navLinks.classList.toggle('flex-col');
                navLinks.classList.toggle('absolute');
                navLinks.classList.toggle('top-16');
                navLinks.classList.toggle('right-0');
                navLinks.classList.toggle('bg-white');
                navLinks.classList.toggle('w-full');
                navLinks.classList.toggle('py-4');
                navLinks.classList.toggle('shadow-lg');
                navLinks.classList.toggle('space-x-8');
                navLinks.classList.toggle('space-x-reverse');
                navLinks.classList.toggle('space-y-4');
            });
        }
        
        document.addEventListener('DOMContentLoaded', function() {
            initMobileMenu();
        });