// Añadir un producto al carrito en LocalStorage
function addToCart(productName, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: productName, price: parseFloat(price) });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${productName} agregado al carrito!`);
    updateCartDisplay();
}

// Mostrar carrito actual
function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.getElementById('cart-items');
    if(!cartContainer) return;
    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item,index) => {
        total += item.price;
        cartContainer.innerHTML += `<div class="d-flex justify-content-between align-items-center mb-2 p-2 border rounded cart-item">
            <span>${item.name} - $${item.price.toFixed(2)}</span>
            <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">Eliminar</button>
        </div>`;
    });

    const totalContainer = document.getElementById('cart-total');
    if(totalContainer)
        totalContainer.textContent = `Total: $${total.toFixed(2)}`;
}

// Eliminar producto del carrito
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index,1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

// Generar link WhatsApp con pedido
function generateWhatsAppLink() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let message = 'Hola, quiero hacer un pedido desde SensualShop:\n';
    let total = 0;
    cart.forEach(item => {
        message += `- ${item.name} - $${item.price.toFixed(2)}\n`;
        total += item.price;
    });
    message += `Total: $${total.toFixed(2)}`;
    const phone = '1234567890'; // Cambia por tu número real sin + o espacios
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

document.addEventListener('DOMContentLoaded', updateCartDisplay);