

window.onload = function () {
    const cartItem = JSON.parse(localStorage.getItem("cartItem"));

    if (cartItem) {
        let quantity = 1;
        const deliveryCharge = 499 ;

        const cartDiv = document.getElementById("cart");

        function renderCart() {
            const itemTotal = cartItem.price * quantity;
            const total = itemTotal + deliveryCharge;

            cartDiv.innerHTML = `
                <div class="card d-flex flex-row align-items-center p-3 mb-3" style="width: 100%;">
                    <img src="${cartItem.image}" alt="${cartItem.name}" style="width:100px; height:100px;">
                    <div class="ms-3">
                        <h5>${cartItem.name}</h5>
                        <p>Price: ₹${cartItem.price.toLocaleString()}</p>
                        <div class="d-flex align-items-center">
                            <button id="decreaseBtn" class="btn btn-secondary btn-sm">-</button>
                            <span id="quantity" class="mx-2">${quantity}</span>
                            <button id="increaseBtn" class="btn btn-secondary btn-sm">+</button>
                        </div>
                        <p class="mt-2">Subtotal: ₹${itemTotal.toLocaleString()}</p>
                    </div>
                </div>
            `;

            const sub2 = document.getElementById("sub2");
            sub2.innerHTML = `
                <h4 id="Orders">Price Details</h4>
                <hr id="line">
                <div class="px-3">
                    <div class="d-flex justify-content-between mb-2">
                        <span>Price (${quantity} item${quantity > 1 ? 's' : ''})</span>
                        <span>₹${itemTotal.toLocaleString()}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Delivery Charges</span>
                        <span>₹${deliveryCharge}</span>
                    </div>
                    <hr>
                    <div class="d-flex justify-content-between fw-bold align-items-center">
                        <span>Total Amount</span>
                        <span>₹${total.toLocaleString()}</span>
                    </div>
                    <button id="placeOrderBtn" 
                        style="
                            margin-top: 24px; 
                            width: 100%; 
                            border-radius: 12px; 
                            background-color: cornflowerblue; 
                            border: none; 
                            color: #fff; 
                            padding: 10px 0; 
                            font-size: 1rem;
                            font-weight: 500;
                            box-shadow: 0 2px 6px rgba(0,0,0,0.08);
                            transition: background 0.2s;
                            cursor: pointer;
                        ">
                        Place Order
                    </button>
                </div>
            `;

            document.getElementById("increaseBtn").onclick = function () {
                quantity++;
                renderCart();
            };

            document.getElementById("decreaseBtn").onclick = function () {
                if (quantity > 1) {
                    quantity--;
                    renderCart();
                }
            };

            const placeOrderBtn = document.getElementById("placeOrderBtn");
            if (placeOrderBtn) {
                placeOrderBtn.onclick = function () {
                    alert("Order placed successfully!");
                };
            }
        }

        renderCart();
    }
};