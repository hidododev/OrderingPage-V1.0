// ==========================
// FreshBite Self Order Kiosk
// ==========================

// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart badge
function updateCartBadge() {
    const badge = document.getElementById("cart-count");

    if (!badge) return;

    let total = 0;

    cart.forEach(item => total += item.qty);

    badge.textContent = total;
}

// Add item
function addToCart(name, price) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            name,
            price,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartBadge();

    alert(name + " added to cart!");
}

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Display cart
function loadCart() {

    const container = document.getElementById("cart-items");

    if (!container) return;

    container.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = "<h2>Your cart is empty.</h2>";
        return;
    }

    cart.forEach((item, index) => {

        subtotal += item.price * item.qty;

        container.innerHTML += `
        <div class="cart-item">

            <div>
                <h3>${item.name}</h3>
                <p>Rp ${item.price.toLocaleString()}</p>
            </div>

            <div class="qty">

                <button onclick="changeQty(${index},-1)">−</button>

                <span>${item.qty}</span>

                <button onclick="changeQty(${index},1)">+</button>

            </div>

        </div>
        `;
    });

    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    if(document.getElementById("subtotal"))
        document.getElementById("subtotal").innerText =
            "Rp " + subtotal.toLocaleString();

    if(document.getElementById("tax"))
        document.getElementById("tax").innerText =
            "Rp " + tax.toLocaleString();

    if(document.getElementById("total"))
        document.getElementById("total").innerText =
            "Rp " + total.toLocaleString();
}

// Change quantity
function changeQty(index, amount){

    cart[index].qty += amount;

    if(cart[index].qty <= 0){
        cart.splice(index,1);
    }

    saveCart();

    updateCartBadge();

    loadCart();
}

// Checkout
function checkout(){

    if(cart.length === 0){

        alert("Your cart is empty.");

        return;
    }

    window.location = "payment.html";

}

// Payment
function pay(){

    const order =
        "FB" + Math.floor(Math.random()*9000 + 1000);

    alert(
        "Payment Successful!\n\n" +
        "Order Number: " + order +
        "\nEstimated Time: 10 minutes"
    );

    localStorage.removeItem("cart");

    window.location = "index.html";

}

// Initialize
updateCartBadge();
loadCart();

let popupName = "";
let popupPrice = 0;
let popupQty = 1;

function openPopup(name, price){

    popupName = name;
    popupPrice = price;
    popupQty = 1;

    document.getElementById("popup-name").innerText = name;
    document.getElementById("popup-price").innerText =
        "Rp " + price.toLocaleString();

    document.getElementById("popup-notes").value = "";

    updatePopupTotal();

    document.getElementById("popup").classList.add("show");

}

function closePopup(){

    document.getElementById("popup").classList.remove("show");

}

function changePopupQty(change){

    popupQty += change;

    if(popupQty < 1)
        popupQty = 1;

    document.getElementById("popup-qty").innerText = popupQty;

    updatePopupTotal();

}

function updatePopupTotal(){

    document.getElementById("popup-total").innerText =
    "Total: Rp " +
    (popupQty * popupPrice).toLocaleString();

}

function confirmAdd(){

    const notes =
        document.getElementById("popup-notes").value;

    cart.push({

        name: popupName,
        price: popupPrice,
        qty: popupQty,
        notes: notes

    });

    saveCart();

    updateCartBadge();

    closePopup();

}