// main.js

document.addEventListener('DOMContentLoaded', () => {

    // Lógica para el menú hamburguesa
    const hamburger = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Cierra el menú al hacer clic en un enlace
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Lógica del carrito
    window.updateCartCount = function() {
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const count = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = count;
        });
    };

    window.formatPrice = function(price) {
        if (typeof price !== 'number') return price;
        return price.toLocaleString('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        });
    };

    window.showNotification = function(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    };

    window.getCategoryName = function(category) {
        const names = {
            libro: 'Libros',
            musica: 'Música',
            pelicula: 'Películas'
        };
        return names[category] || category;
    };

    window.getCategoryColor = function(category) {
        const colorMap = {
            libro: '#1e3a8a',
            musica: '#22c55e',
            pelicula: '#06b6d4'
        };
        return colorMap[category] || 'var(--primary)';
    };

    window.addToCart = function(itemId) {
        const item = recommendationsData.find(i => i.id === itemId);
        if (item) {
            let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
            const existingItem = cartItems.find(i => i.id === itemId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cartItems.push({...item, quantity: 1});
            }
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            updateCartCount();
            showNotification('Producto añadido al carrito', 'success');
        }
    };

    window.removeFromCart = function(itemId) {
        let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        cartItems = cartItems.filter(item => item.id !== itemId);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        updateCartCount();
        showNotification('Producto eliminado del carrito', 'info');
    };

const statNumbers = document.querySelectorAll('.stat-number');
const section = document.querySelector('.statistics-section');
let animated = false;

function animateNumbers() {
    statNumbers.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const increment = target / 200; // Ajusta este valor para controlar la velocidad

        const updateCount = () => {
            const currentCount = +stat.textContent;
            if (currentCount < target) {
                stat.textContent = Math.ceil(currentCount + increment);
                setTimeout(updateCount, 10); // Llama a la función cada 10ms
            } else {
                stat.textContent = target;
            }
        };
        updateCount();
    });
}

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5 // El 50% de la sección debe ser visible para activarse
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
            animateNumbers();
            animated = true;
        }
    });
}, observerOptions);

if (section) {
    observer.observe(section);
}
    // Inicializa el conteo del carrito al cargar la página
    updateCartCount();
}           );

// Lógica para el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            console.log('Formulario de contacto enviado');

            const notification = document.getElementById('notification');
            if (notification) {
                notification.style.display = 'block';
                setTimeout(() => {
                    notification.style.display = 'none';
                }, 5000);
            }

            this.reset();
        });
    }