// Lógica para la página del carrito

document.addEventListener('DOMContentLoaded', function() {
    const cartContent = document.getElementById('cartContent');
    const emptyCart = document.getElementById('emptyCart');
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

    function renderCart() {
        if (cartItems.length === 0) {
            emptyCart.classList.remove('hidden');
            cartContent.innerHTML = '';
            emptyCart.innerHTML = `
                <i class="fas fa-shopping-cart" style="font-size:3rem;color:var(--gray);"></i>
                <h3>Tu carrito está vacío</h3>
                <p>Agrega productos para verlos aquí.</p>
            `;
            return;
        }
        emptyCart.classList.add('hidden');
        cartContent.innerHTML = '';
        cartItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}" />
                </div>
                <div class="cart-item-details">
                    <h3>${item.title}</h3>
                    <div class="cart-item-price">${typeof formatPrice === 'function' ? formatPrice(item.price) : `$${item.price}`}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeItem(${item.id})">Eliminar</button>
                </div>
            `;
            cartContent.appendChild(div);
        });
    }

    window.updateQuantity = function(id, delta) {
        const item = cartItems.find(i => i.id === id);
        if (item) {
            item.quantity = Math.max(1, item.quantity + delta);
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            renderCart();
            if (typeof updateCartCount === 'function') updateCartCount();
        }
    };

    window.removeItem = function(id) {
        cartItems = cartItems.filter(i => i.id !== id);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        renderCart();
        if (typeof updateCartCount === 'function') updateCartCount();
    };

    renderCart();
});