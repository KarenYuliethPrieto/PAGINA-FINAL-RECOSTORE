// Dinamismo para la sección de categorías
document.addEventListener('DOMContentLoaded', function() {
    const categories = [
        {
            name: 'Libros',
            img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
            alt: 'Libros',
            link: 'recommendations.html?category=libro',
            desc: 'Descubre nuevas historias que capturarán tu imaginación'
        },
        {
            name: 'Música',
            img: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80',
            alt: 'Música',
            link: 'recommendations.html?category=musica',
            desc: 'Encuentra tu próxima banda sonora favorita'
        },
        {
            name: 'Películas',
            img: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
            alt: 'Películas',
            link: 'recommendations.html?category=pelicula',
            desc: 'Sumérgete en mundos cinematográficos fascinantes'
        }
    ];
    const grid = document.getElementById('categoriesGrid');
    if (grid) {
        grid.innerHTML = categories.map(cat => `
            <div class="category-card">
                <img src="${cat.img}" alt="${cat.alt}" onerror="this.src='https://via.placeholder.com/600x300?text=${cat.name}';">
                <div class="category-overlay">
                    <h3>${cat.name}</h3>
                    <p>${cat.desc}</p>
                    <a href="${cat.link}" class="category-link" aria-label="Explorar ${cat.name}">Explorar ${cat.name}</a>
                </div>
            </div>
        `).join('');
    }
});