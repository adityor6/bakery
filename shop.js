// Script to add products to the shopping cart
let cart = [];

const addToCartButtons = document.querySelectorAll('.product-card button');
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productName = e.target.parentElement.querySelector('h3').textContent;
        const productPrice = e.target.parentElement.querySelector('p').textContent;
        
        // Add product to the cart array
        cart.push({ name: productName, price: productPrice });
        
        // Display cart
        updateCartDisplay();
    });
});

function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    // If cart is empty, display message
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <p>${item.name} - ${item.price}</p>
        `).join('');
    }
}

// Checkout button
document.getElementById('checkout').addEventListener('click', () => {
    if (cart.length > 0) {
        alert("Proceeding to checkout...");
        // Implement checkout functionality here (e.g., payment processing)
    } else {
        alert("Your cart is empty.");
    }
});
