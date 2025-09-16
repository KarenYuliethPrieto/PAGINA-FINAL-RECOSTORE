// Funcionalidad para la página de contacto

document.addEventListener('DOMContentLoaded', function() {
    // Validación y notificación del formulario
    const contactForm = document.getElementById('contactForm');
    const notification = document.getElementById('notification');

    if (contactForm && notification) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            if (email.trim() === '' || subject.trim() === '' || message.trim() === '') {
                alert('Por favor, completa todos los campos.');
                return;
            }

            notification.classList.add('show');
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);

            contactForm.reset();
        });
    }
});