// Lógica para cargar y filtrar recomendaciones
document.addEventListener('DOMContentLoaded', function() {
    // Cargar recomendaciones al abrir la página
    loadRecommendations();
    
    // Configurar event listeners para los filtros
    const genreFilter = document.getElementById('genreFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchInput = document.getElementById('searchInput');
    
    if (genreFilter) {
        genreFilter.addEventListener('change', applyFilters);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keyup', applyFilters);
        
        // Botón de búsqueda
        const searchBtn = document.querySelector('.search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', applyFilters);
        }
    }
    
    // Verificar si hay parámetros de URL (búsqueda o categoría)
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    const category = urlParams.get('category');
    
    if (searchQuery && searchInput) {
        searchInput.value = searchQuery;
    }
    
    if (category && genreFilter) {
        // Seleccionar automáticamente la categoría en el filtro
        const categoryMap = {
            libro: 'Ficción',
            musica: 'Pop',
            pelicula: 'Acción'
        };
        
        if (categoryMap[category]) {
            genreFilter.value = categoryMap[category];
        }
    }
    
    // Aplicar filtros iniciales
    applyFilters();
});

// Base de datos de productos/recomendaciones (unificada)
const products = [
    // Libros
    { id: 1, title: 'El nombre del viento', author: 'Patrick Rothfuss', genre: 'Fantasía', category: 'libro', price: 350, rating: 4.8, year: 2007 },
    { id: 2, title: '1984', author: 'George Orwell', genre: 'Ciencia Ficción', category: 'libro', price: 280, rating: 4.7, year: 1949 },
    { id: 3, title: 'Cien años de soledad', author: 'Gabriel García Márquez', genre: 'Realismo Mágico', category: 'libro', price: 320, rating: 4.6, year: 1967 },
    { id: 4, title: 'Harry Potter y la piedra filosofal', author: 'J.K. Rowling', genre: 'Fantasía', category: 'libro', price: 290, rating: 4.9, year: 1997 },
    { id: 5, title: 'El señor de los anillos', author: 'J.R.R. Tolkien', genre: 'Fantasía', category: 'libro', price: 450, rating: 4.8, year: 1954 },
    
    // Música
    { id: 6, title: 'Bohemian Rhapsody', artist: 'Queen', genre: 'Rock', category: 'musica', price: 150, rating: 4.9, year: 1975 },
    { id: 7, title: 'Thriller', artist: 'Michael Jackson', genre: 'Pop', category: 'musica', price: 180, rating: 4.8, year: 1982 },
    { id: 8, title: 'The Dark Side of the Moon', artist: 'Pink Floyd', genre: 'Rock', category: 'musica', price: 220, rating: 4.7, year: 1973 },
    { id: 9, title: 'Abbey Road', artist: 'The Beatles', genre: 'Rock', category: 'musica', price: 200, rating: 4.8, year: 1969 },
    { id: 10, title: 'Random Access Memories', artist: 'Daft Punk', genre: 'Electrónica', category: 'musica', price: 190, rating: 4.6, year: 2013 },
    
    // Películas
    { id: 11, title: 'El Padrino', director: 'Francis Ford Coppola', genre: 'Drama', category: 'pelicula', price: 250, rating: 4.9, year: 1972 },
    { id: 12, title: 'Parásitos', director: 'Bong Joon-ho', genre: 'Suspense', category: 'pelicula', price: 230, rating: 4.8, year: 2019 },
    { id: 13, title: 'El viaje de Chihiro', director: 'Hayao Miyazaki', genre: 'Animación', category: 'pelicula', price: 210, rating: 4.7, year: 2001 },
    { id: 14, title: 'Interestelar', director: 'Christopher Nolan', genre: 'Ciencia Ficción', category: 'pelicula', price: 240, rating: 4.8, year: 2014 },
    { id: 15, title: 'El laberinto del fauno', director: 'Guillermo del Toro', genre: 'Fantasía', category: 'pelicula', price: 220, rating: 4.6, year: 2006 }
];

// Cargar recomendaciones
function loadRecommendations() {
    const loadingElement = document.getElementById('loading');
    const gridElement = document.getElementById('recommendationsGrid');
    
    // Mostrar loading
    if (loadingElement) loadingElement.style.display = 'block';
    if (gridElement) gridElement.innerHTML = '';
    
    // Simular carga de datos
    setTimeout(() => {
        applyFilters();
        if (loadingElement) loadingElement.style.display = 'none';
    }, 1000);
}

// Mostrar productos en la cuadrícula
function displayProducts(productsToShow) {
    const gridElement = document.getElementById('recommendationsGrid');
    
    if (!gridElement) return;
    
    if (productsToShow.length === 0) {
        gridElement.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No se encontraron resultados</h3>
                <p>Intenta con otros filtros o términos de búsqueda</p>
            </div>
        `;
        return;
    }
    
    gridElement.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        productElement.innerHTML = `
            <div class="product-image">
                <div class="image-placeholder" style="background-color: ${getCategoryColor(product.category)}">
                    ${getCategoryIcon(product.category)}
                </div>
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="quickView(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-creator">${product.author || product.artist || product.director}</p>
                <div class="product-meta">
                    <span class="product-genre">${product.genre}</span>
                    <span class="product-year">${product.year}</span>
                </div>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-value">${product.rating}</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
        
        gridElement.appendChild(productElement);
    });
}

// Aplicar filtros
function applyFilters() {
    const genreFilter = document.getElementById('genreFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    
    let filteredProducts = [...products];
    
    // Filtrar por categoría
    if (categoryFilter && categoryFilter.value) {
        filteredProducts = filteredProducts.filter(product => 
            product.category === categoryFilter.value
        );
    }
    
    // Filtrar por género
    if (genreFilter && genreFilter.value) {
        filteredProducts = filteredProducts.filter(product => 
            product.genre.toLowerCase().includes(genreFilter.value.toLowerCase())
        );
    }
    
    // Filtrar por búsqueda
    if (searchInput && searchInput.value.trim()) {
        const searchTerm = searchInput.value.trim().toLowerCase();
        filteredProducts = filteredProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm) ||
            (product.author && product.author.toLowerCase().includes(searchTerm)) ||
            (product.artist && product.artist.toLowerCase().includes(searchTerm)) ||
            (product.director && product.director.toLowerCase().includes(searchTerm)) ||
            product.genre.toLowerCase().includes(searchTerm)
        );
    }
    
    // Ordenar
    if (sortFilter && sortFilter.value) {
        switch(sortFilter.value) {
            case 'newest':
                filteredProducts.sort((a, b) => b.year - a.year);
                break;
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'popular':
            default:
                filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
        }
    }
    
    displayProducts(filteredProducts);
}

// Vista rápida de producto
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Crear modal de vista rápida
    const modal = document.createElement('div');
    modal.className = 'modal quick-view-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Vista Rápida</h3>
                <button class="modal-close" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="quick-view-content">
                    <div class="quick-view-image">
                        <div class="image-placeholder large" style="background-color: ${getCategoryColor(product.category)}">
                            ${getCategoryIcon(product.category)}
                        </div>
                    </div>
                    <div class="quick-view-details">
                        <h2>${product.title}</h2>
                          <p class="product-creator">${product.author || product.artist || product.director}</p>
                        <div class="product-meta">
                            <span class="product-genre">${product.genre}</span>
                            <span class="product-year">${product.year}</span>
                        </div>
                        <div class="product-rating">
                            ${generateStarRating(product.rating)}
                            <span class="rating-value">${product.rating}</span>
                        </div>
                        <p class="product-description">
                            ${getProductDescription(product)}
                        </p>
                        <div class="product-price-large">${formatPrice(product.price)}</div>
                        <button class="btn btn-primary" onclick="addToCart(${product.id}); this.closest('.modal').remove();">
                            <i class="fas fa-shopping-cart"></i> Añadir al carrito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Añadir producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Verificar si el producto ya está en el carrito
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex >= 0) {
        // Incrementar cantidad si ya existe
        cart[existingItemIndex].quantity += 1;
    } else {
        // Añadir nuevo producto al carrito
        cart.push({
            id: product.id,
            title: product.title,
            author: product.author || product.artist || product.director,
            genre: product.genre,
            category: product.category,
            price: product.price,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Producto añadido al carrito', 'success');
}

// Generar estrellas de valoración
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Obtener descripción del producto
function getProductDescription(product) {
    const descriptions = {
        libro: `Una obra maestra del género ${product.genre} que ha cautivado a lectores de todo el mundo.`,
        musica: `Un álbum icónico del género ${product.genre} que ha dejado una marca indeleble en la historia de la música.`,
        pelicula: `Una película extraordinaria del género ${product.genre} que ha recibido elogios de la crítica y el público.`
    };
    
    return descriptions[product.category] || 'Una excelente opción que seguramente disfrutarás.';
}

// Cargar opciones de filtro
function loadFilterOptions() {
    const categoryFilter = document.getElementById('categoryFilter');
    const genreFilter = document.getElementById('genreFilter');
    
    if (categoryFilter) {
        // Limpiar y agregar opciones de categoría
        categoryFilter.innerHTML = '<option value="">Todas las categorías</option>';
        const categories = [...new Set(products.map(p => p.category))];
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = getCategoryName(cat);
            categoryFilter.appendChild(option);
        });
    }
    
    if (genreFilter) {
        // Limpiar y agregar opciones de género
        genreFilter.innerHTML = '<option value="">Todos los géneros</option>';
        const genres = [...new Set(products.map(p => p.genre))];
        genres.forEach(genre => {
            const option = document.createElement('option');
            option.value = genre;
            option.textContent = genre;
            genreFilter.appendChild(option);
        });
    }
}

// Obtener nombre de categoría para mostrar
function getCategoryName(category) {
    const names = {
        libro: 'Libros',
        musica: 'Música',
        pelicula: 'Películas'
    };
    return names[category] || category;
}

// Inicializar filtros al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    loadFilterOptions();
});