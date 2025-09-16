// Lógica para la página de checkout

document.addEventListener('DOMContentLoaded', function() {
    const orderSummary = document.getElementById('orderSummary');
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    if (!orderSummary) return;

    if (cartItems.length === 0) {
        orderSummary.innerHTML = '<p>No hay productos en tu pedido.</p>';
        return;
    }

    let total = 0;
    orderSummary.innerHTML = cartItems.map(item => {
        total += item.price * item.quantity;
        return `
            <div style="margin-bottom:1rem;">
                <strong>${item.title}</strong> x${item.quantity} - ${formatPrice(item.price * item.quantity)}
            </div>
        `;
    }).join('');
    orderSummary.innerHTML += `<hr><div><strong>Total:</strong> ${formatPrice(total)}</div>`;

    // Limpiar carrito después de mostrar resumen
    localStorage.removeItem('cartItems');
    updateCartCount();
});