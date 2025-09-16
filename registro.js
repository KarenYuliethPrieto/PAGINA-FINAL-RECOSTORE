// Lógica para la página de registro

document.addEventListener('DOMContentLoaded', function() {
    const temaSelect = document.getElementById('tema');
    const generoSelect = document.getElementById('genero');

    // Datos de géneros por tema
    const generosPorTema = {
        libro: ['Ficción', 'No ficción', 'Ciencia ficción', 'Fantasía', 'Misterio', 'Romance', 'Terror', 'Aventura', 'Biografía', 'Historia', 'Juvenil', 'Autoayuda', 'Poesía', 'Drama', 'Humor', 'Suspenso', 'Clásicos', 'Distopía', 'Policíaca', 'Cuentos'],
        musica: ['Pop', 'Rock', 'Jazz', 'Clásica', 'Reggaetón', 'Indie', 'Hip Hop', 'Metal', 'Electrónica', 'Salsa', 'Cumbia', 'Folk', 'Blues', 'Country', 'Punk', 'Trap', 'R&B', 'Alternativa', 'K-Pop', 'Balada'],
        pelicula: ['Acción', 'Comedia', 'Drama', 'Terror', 'Animación', 'Documental', 'Ciencia ficción', 'Fantasía', 'Romance', 'Suspenso', 'Aventura', 'Musical', 'Crimen', 'Histórica', 'Deporte', 'Guerra', 'Misterio', 'Western', 'Familiar', 'Cortometraje']
    };

    // Cargar géneros según el tema seleccionado
    if (temaSelect && generoSelect) {
        temaSelect.addEventListener('change', function() {
            const tema = temaSelect.value;
            generoSelect.innerHTML = '<option value="">Selecciona un género</option>';
            if (generosPorTema[tema]) {
                generosPorTema[tema].forEach(g => {
                    const opt = document.createElement('option');
                    opt.value = g.toLowerCase().replace(/\s+/g, '-');
                    opt.textContent = g;
                    generoSelect.appendChild(opt);
                });
            }
        });
    }

    // Envío del formulario
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const tema = temaSelect.value;
            const genero = generoSelect.value;
            const preferencias = Array.from(document.querySelectorAll('input[name="preferencias"]:checked')).map(cb => cb.value);
            const temaColor = document.getElementById('temaColor').value;

            if (!nombre || !email || !tema || !genero) {
                alert('Por favor, completa todos los campos obligatorios.');
                return;
            }

            localStorage.setItem('usuario', JSON.stringify({
                nombre, email, tema, genero, preferencias, temaColor
            }));
            localStorage.setItem('theme', temaColor);

            document.documentElement.classList.remove('light-theme', 'dark-theme');
            document.documentElement.classList.add(temaColor + '-theme');

            alert(`¡Bienvenido ${nombre}! Tus preferencias han sido guardadas.`);
            window.location.href = "recommendations.html";
        });
    }

    // Cargar datos previos si existen
    try {
        const usuario = JSON.parse(localStorage.getItem('usuario')) || {};
        if (usuario.nombre) document.getElementById('nombre').value = usuario.nombre;
        if (usuario.email) document.getElementById('email').value = usuario.email;
        if (usuario.tema) {
            temaSelect.value = usuario.tema;
            temaSelect.dispatchEvent(new Event('change'));
            if (usuario.genero) {
                setTimeout(() => {
                    generoSelect.value = usuario.genero;
                }, 100);
            }
        }
        if (usuario.preferencias) {
            usuario.preferencias.forEach(pref => {
                const checkbox = document.querySelector(`input[name="preferencias"][value="${pref}"]`);
                if (checkbox) checkbox.checked = true;
            });
        }
        if (usuario.temaColor) {
            document.getElementById('temaColor').value = usuario.temaColor;
        }
    } catch (e) {
        console.error('Error al cargar datos de usuario:', e);
    }
});