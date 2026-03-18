let cart = [];

function addToCart(title, price) {
    cart.push({ title, price });
    updateCart();
}

// NEW: Function to remove an item by its index
function removeFromCart(index) {
    // .splice(start, deleteCount) removes 1 item at the specific index
    cart.splice(index, 1); 
    updateCart();
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsList = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    // Added a "Remove" button that passes the current 'index'
    itemsList.innerHTML = cart.map((item, index) => `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; font-size: 0.8rem; border-bottom: 1px solid #1a1a1a; padding-bottom: 8px;">
            <div>
                <span style="display: block; font-weight: bold;">${item.title}</span>
                <span>$${item.price}</span>
            </div>
            <button 
                onclick="removeFromCart(${index})" 
                style="background: #ff4444; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">
                Remove
            </button>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + item.price, 0);
    // Use .toFixed(2) to keep the price looking like currency (e.g., $10.00)
    totalEl.innerText = `$${total.toFixed(2)}`;
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}