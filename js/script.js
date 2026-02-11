// LocalStorage Initialization
let cart = JSON.parse(localStorage.getItem('restaurantCart')) || [];

// 1. Global Function: Update Navbar Cart Count Badge
function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        // Quantities-ah add panni total count edukkurom
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.innerText = totalItems;
    }
}

// 2. Add to Cart Logic
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('order-btn')) {
        const card = e.target.closest('.menu-card');
        const item = {
            name: card.querySelector('h3').innerText,
            price: card.querySelector('.price').innerText,
            image: card.querySelector('img').src,
            quantity: 1
        };

        const existing = cart.find(i => i.name === item.name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push(item);
        }

        localStorage.setItem('restaurantCart', JSON.stringify(cart));
        updateCartCount();
        alert(item.name + " added to cart!");
        
        // Cart page-laye add panna, list-ah refresh pannanum
        if (window.location.pathname.includes('cart.html')) displayCart();
    }
});

// 3. Search Filter Logic (Menu Page)
const searchInput = document.getElementById('menuSearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.menu-card');

        cards.forEach(card => {
            const name = card.querySelector('h3').innerText.toLowerCase();
            // Search term matches-ah irundha display aagum
            card.style.display = name.includes(term) ? 'block' : 'none';
        });
    });
}

// 4. Cart Display Logic (Cart Page)
function displayCart() {
    const container = document.querySelector('.cart-items');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<h2 style='text-align:center; padding:50px; color:white;'>Your cart is empty!</h2>";
        const summary = document.getElementById('cart-summary');
        if (summary) summary.style.display = 'none';
        return;
    }

    const summary = document.getElementById('cart-summary');
    if (summary) summary.style.display = 'block';
    
    let total = 0;

    container.innerHTML = cart.map((item, index) => {
        // Price string-la irundhu number edukkurom (₹280 -> 280)
        const priceValue = parseInt(item.price.replace(/[^\d]/g, ''));
        total += priceValue * item.quantity;

        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p>${item.price} x ${item.quantity}</p>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})" aria-label="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');

    const totalPriceElement = document.getElementById('total-price');
    if (totalPriceElement) totalPriceElement.innerText = '₹' + total;
}

// 5. Remove Item from Cart
window.removeItem = (index) => {
    cart.splice(index, 1);
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
};

// 6. Form Validation Logic (Contact Page)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const phone = document.getElementById('userPhone').value.trim();
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        
        let isValid = true;

        // Name Check
        if (name.length < 3) {
            document.getElementById('nameError').innerText = "Name is too short.";
            isValid = false;
        } else { document.getElementById('nameError').innerText = ""; }

        // Email Check
        if (!emailRegex.test(email)) {
            document.getElementById('emailError').innerText = "Invalid email format.";
            isValid = false;
        } else { document.getElementById('emailError').innerText = ""; }

        // Phone Check
        if (!phoneRegex.test(phone)) {
            document.getElementById('phoneError').innerText = "Must be 10 digits.";
            isValid = false;
        } else { document.getElementById('phoneError').innerText = ""; }

        if (isValid) {
            alert("Thank you " + name + "! We received your message.");
            contactForm.reset();
        }
    });
}

// Initialize Badge and List on Load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    displayCart();
});