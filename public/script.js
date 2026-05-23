// ========================
// CART SYSTEM (FIXED)
// ========================

let cart = [];

const cartIcon = document.getElementById('cart-icon');
const cartDropdown = document.getElementById('cart-dropdown');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceElement = document.getElementById('total-price');


cartIcon.addEventListener('click', (e) => {
    cartDropdown.classList.toggle('active');
});


document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);

        cart.push({ name, price });
        updateCart();
    });
});

function updateCart() {
    cartCount.innerText = cart.length;
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-msg">Your cart is empty</p>`;
        totalPriceElement.innerText = "0.00";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.name}</span>
            <span>$${item.price}</span>
        `;
        cartItemsContainer.appendChild(div);
    });

    totalPriceElement.innerText = total.toFixed(2);
}


// ========================
// RESERVATION FORM (Local Storage)
// ========================

const reservationForm = document.getElementById('reservationForm');

reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        id: Date.now(),
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        persons: document.getElementById('persons').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        message: document.getElementById('message').value,
        submittedAt: new Date().toLocaleString()
    };

    
    fetch('/api/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        reservationForm.reset();
    })
    .catch(err => console.error("Error sending reservation:", err));
});

// ========================
// CHECKOUT SYSTEM
// ========================
const checkoutBtn = document.querySelector('.btn-checkout');

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    const newOrder = {
        id: Date.now(),
        items: cart,
        total: document.getElementById('total-price').innerText,
        date: new Date().toLocaleString()
    };

    
    fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        cart = []; 
        updateCart();
        cartDropdown.classList.remove('active');
    })
    .catch(err => console.error("Error sending order:", err));
});