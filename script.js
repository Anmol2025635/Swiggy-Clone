
// Shopping Cart
let cart = [];


// Add Food to Cart
function addToCart(name, price) {

    price = Number(price);

    if (isNaN(price) || price <= 0) {
        alert("Invalid food price!");
        return;
    }

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}


// Update Cart
function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;
    });


    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }


    // Update Total Price
    document.getElementById("total-price").innerText = total;

    // Update Cart Count
    document.getElementById("cart-count").innerText = count;
}


// Increase or Decrease Quantity
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


// Remove Food Item
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}


// Search Restaurants
function searchFood() {

    let input = document.getElementById("search")
        .value.toLowerCase().trim();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        let name = card.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

// Checkout Page

function updateCheckout() {

    let checkoutItems = document.getElementById("checkout-items");

    let itemTotal = 0;

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(item => {

        let subtotal = Number(item.price) * Number(item.quantity);

        itemTotal += subtotal;

        checkoutItems.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin:12px 0;">
                <span>${item.name} × ${item.quantity}</span>
                <strong>₹${subtotal}</strong>
            </div>
        `;
    });

    let deliveryFee = cart.length > 0 ? 30 : 0;
    let platformFee = cart.length > 0 ? 5 : 0;

    let finalTotal = itemTotal + deliveryFee + platformFee;

    document.getElementById("item-total").innerText = "₹" + itemTotal;

    document.getElementById("final-total").innerText = "₹" + finalTotal;
}


// Place Order

function placeOrder() {

    let name = document.getElementById("customer-name").value.trim();

    let phone = document.getElementById("customer-phone").value.trim();

    let address = document.getElementById("customer-address").value.trim();

    if (cart.length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    if (!name || !phone || !address) {
        alert("Please fill all delivery details!");
        return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number!");
        return;
    }

    document.getElementById("order-message").innerText =
        "🎉 Order placed successfully! Thank you, " + name + "!";

    cart = [];

    updateCart();
    updateCheckout();
}


// Update checkout whenever cart changes

const oldUpdateCart = updateCart;

updateCart = function() {
    oldUpdateCart();
    updateCheckout();
};

// Initial checkout display

updateCheckout();
function goToCart() {
    document.getElementById("my-cart").scrollIntoView({
        behavior: "smooth"
    });
}

function filterFood(category) {

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        let foodCategory = card.dataset.category;

        if (category === "all" || foodCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

function filterRating(minRating) {

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        let rating = Number(card.dataset.rating);

        if (minRating === "all" || rating >= minRating) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}
