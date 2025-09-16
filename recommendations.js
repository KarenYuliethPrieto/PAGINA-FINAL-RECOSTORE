// Lógica para la página de recomendaciones

const recommendationsData = [
    {
        id: 1,
        title: "El nombre del viento",
        category: "libro",
        genre: "fantasia",
        description: "La historia de Kvothe, un personaje legendario que esconde su verdadera identidad.",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        isNew: true
    },
    // ...otros productos...
];

function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

function renderRecommendations(recommendations) {
    const grid = document.getElementById('recommendationsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    if (recommendations.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: var(--gray);"></i>
                <h3>No se encontraron recomendaciones</h3>
                <p>Intenta ajustar los filtros para ver más resultados.</p>
            </div>
        `;
        return;
    }
    recommendations.forEach(item => {
        const categoryText = 
            item.category === 'libro' ? 'Libro' : 
            item.category === 'musica' ? 'Música' : 'Película';
        const card = document.createElement('div');
        card.className = 'reco-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="reco-card-content">
                <span class="category">${categoryText}</span>
                <h3>${item.title}</h3>
                <p class="description">${item.description}</p>
                <div class="price">$${item.price.toFixed(2)}</div>
                <div class="reco-card-actions">
                    <div class="rating">
                        ${generateStarRating(item.rating)}
                        <span style="color: var(--gray); font-size: 0.9rem; margin-left: 5px;">${item.rating}</span>
                    </div>
                    <button class="btn btn-primary" onclick="addToCart(${item.id})">Añadir</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function addToCart(itemId) {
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
}

document.addEventListener('DOMContentLoaded', () => {
    renderRecommendations(recommendationsData);
});