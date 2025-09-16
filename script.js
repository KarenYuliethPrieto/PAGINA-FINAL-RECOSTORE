// Datos de usuario y recomendaciones

let userData = {
    name: '',
    age: 0,
    contentType: '',
    genres: [],
    theme: 'light'
};

const genresByType = {
    book: ['Ficción', 'No Ficción', 'Ciencia Ficción', 'Fantasía', 'Misterio', 'Romance', 'Thriller', 'Biografía', 'Historia', 'Autoayuda'],
    music: ['Pop', 'Rock', 'Hip Hop', 'Electrónica', 'Jazz', 'Clásica', 'Reggae', 'Metal', 'Indie', 'Latina'],
    movie: ['Acción', 'Comedia', 'Drama', 'Ciencia Ficción', 'Terror', 'Romance', 'Suspense', 'Documental', 'Animación', 'Fantasía']
};

const recommendations = {
    book: [
        { title: 'El nombre del viento', author: 'Patrick Rothfuss', genre: 'Fantasía', year: 2007, ageRestriction: false },
        { title: '1984', author: 'George Orwell', genre: 'Ciencia Ficción', year: 1949, ageRestriction: false },
        { title: 'Cien años de soledad', author: 'Gabriel García Márquez', genre: 'Ficción', year: 1967, ageRestriction: false },
        { title: 'It', author: 'Stephen King', genre: 'Terror', year: 1986, ageRestriction: true },
        { title: 'El código Da Vinci', author: 'Dan Brown', genre: 'Misterio', year: 2003, ageRestriction: false }
    ],
    music: [
        { title: 'Bohemian Rhapsody', artist: 'Queen', genre: 'Rock', year: 1975, ageRestriction: false },
        { title: 'Blinding Lights', artist: 'The Weeknd', genre: 'Pop', year: 2019, ageRestriction: false },
        { title: 'Smells Like Teen Spirit', artist: 'Nirvana', genre: 'Grunge', year: 1991, ageRestriction: false },
        { title: 'Stan', artist: 'Eminem', genre: 'Hip Hop', year: 2000, ageRestriction: true },
        { title: 'Shape of You', artist: 'Ed Sheeran', genre: 'Pop', year: 2017, ageRestriction: false }
    ],
    movie: [
        { title: 'El Padrino', director: 'Francis Ford Coppola', genre: 'Drama', year: 1972, ageRestriction: true },
        { title: 'Parásitos', director: 'Bong Joon-ho', genre: 'Suspense', year: 2019, ageRestriction: true },
        { title: 'Toy Story', director: 'John Lasseter', genre: 'Animación', year: 1995, ageRestriction: false },
        { title: 'El Caballero Oscuro', director: 'Christopher Nolan', genre: 'Acción', year: 2008, ageRestriction: false },
        { title: 'Pulp Fiction', director: 'Quentin Tarantino', genre: 'Crimen', year: 1994, ageRestriction: true }
    ]
};

// Cambiar entre pasos (para formularios multi-paso)
function nextStep(step) {
    document.querySelectorAll('.step').forEach((el, idx) => {
        el.style.display = idx === step ? 'block' : 'none';
    });
}
function prevStep(step) {
    document.querySelectorAll('.step').forEach((el, idx) => {
        el.style.display = idx === step ? 'block' : 'none';
    });
}

// Cargar opciones de género según el tipo de contenido
function loadGenreOptions(contentType) {
    const select = document.getElementById('genreSelect');
    if (!select) return;
    select.innerHTML = '';
    if (genresByType[contentType]) {
        genresByType[contentType].forEach(genre => {
            const option = document.createElement('option');
            option.value = genre;
            option.textContent = genre;
            select.appendChild(option);
        });
    }
}

// Finalizar configuración y mostrar recomendaciones
function finishSetup() {
    // Guardar preferencias en localStorage
    localStorage.setItem('userData', JSON.stringify(userData));
    // Redirigir o mostrar recomendaciones
    window.location.href = 'recommendations.html';
}

// Generar recomendaciones basadas en las preferencias del usuario
function generateRecommendations() {
    // Ejemplo: filtrar por género y tipo
    const { contentType, genres } = userData;
    let recos = recommendations[contentType] || [];
    if (genres.length > 0) {
        recos = recos.filter(r => genres.includes(r.genre));
    }
    return recos;
}

// Reiniciar el proceso
function restartProcess() {
    localStorage.removeItem('userData');
    window.location.reload();
}

// Obtener nombre del tipo de contenido para mostrar
function getContentTypeName(type) {
    switch (type) {
        case 'book': return 'Libro';
        case 'music': return 'Música';
        case 'movie': return 'Película';
        default: return 'Contenido';
    }
}

// Función para actualizar el contador del carrito
function updateCartCount(count) {
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
    });
}

// Función para obtener el conteo actual del carrito
function getCartCount() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
}

// Ejemplo de cómo añadir un producto al carrito
function addToCart(productId) {
    // Buscar producto por ID en recomendaciones
    let allRecos = [...recommendations.book, ...recommendations.music, ...recommendations.movie];
    const product = allRecos.find(p => p.title === productId || p.id === productId);
    if (!product) return;
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const existing = cartItems.find(i => i.title === product.title);
    if (existing) {
        existing.quantity += 1;
    } else {
        cartItems.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount(getCartCount());
}

// Inicializar el contador al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount(getCartCount());
});
