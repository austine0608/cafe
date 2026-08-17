// Get existing cart from localStorage

let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];


// ADD ITEM TO CART

function addToCart(name, price) {

    const existingItem = cart.find(
        item => item.name === name
    );


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    saveCart();


    alert(name + " has been added to your cart!");
}


// SAVE CART

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// DISPLAY CART

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");


    if (!cartItems) {
        return;
    }


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.innerHTML = "";

        return;

    }


    let total = 0;


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;


        total += itemTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>${item.name}</h3>

                    <p>
                        ₦${item.price.toLocaleString()}
                        ×
                        ${item.quantity}
                    </p>

                    <strong>
                        ₦${itemTotal.toLocaleString()}
                    </strong>

                </div>

                <div>

                    <button
                        onclick="increaseQuantity(${index})">
                        +
                    </button>

                    <button
                        onclick="decreaseQuantity(${index})">
                        -
                    </button>

                    <button
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    cartTotal.innerHTML =
        "Total: ₦" + total.toLocaleString();

}


// INCREASE QUANTITY

function increaseQuantity(index) {

    cart[index].quantity++;

    saveCart();

    displayCart();

}


// DECREASE QUANTITY

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }


    saveCart();

    displayCart();

}


// REMOVE ITEM

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}


// PLACE ORDER

function placeOrder(event) {

    event.preventDefault();


    if (cart.length === 0) {

        alert(
            "Your cart is empty. Please add food first."
        );

        return;

    }


    const name =
        document.getElementById("name").value;

    const phone =
        document.getElementById("phone").value;

    const address =
        document.getElementById("address").value;

    const payment =
        document.getElementById("payment").value;


    // Generate order number

    const orderNumber =
        "FH" +
        Math.floor(
            100000 + Math.random() * 900000
        );


    // Calculate total

    let total = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

    });


    // Display notification

    const message =
        document.getElementById("orderMessage");


    message.style.display = "block";


    message.innerHTML = `

        <h3>Order Successful! 🎉</h3>

        <p>
            Thank you, <strong>${name}</strong>.
        </p>

        <p>
            Your order number is:
            <strong>${orderNumber}</strong>
        </p>

        <p>
            Total Amount:
            <strong>₦${total.toLocaleString()}</strong>
        </p>

        <p>
            Payment:
            <strong>${payment}</strong>
        </p>

        <p>
            Your food will be delivered to:
            <strong>${address}</strong>
        </p>

        <p>
            We will contact you on
            <strong>${phone}</strong>.
        </p>

    `;


    // Browser notification

    if ("Notification" in window) {

        if (Notification.permission === "granted") {

            new Notification(
                "FoodHub Order Confirmed",
                {
                    body:
                        "Your order " +
                        orderNumber +
                        " has been placed successfully."
                }
            );

        }

        else if (
            Notification.permission !== "denied"
        ) {

            Notification.requestPermission()
                .then(permission => {

                    if (permission === "granted") {

                        new Notification(
                            "FoodHub Order Confirmed",
                            {
                                body:
                                    "Your order " +
                                    orderNumber +
                                    " has been placed successfully."
                            }
                        );

                    }

                });

        }

    }


    // Empty cart

    cart = [];

    saveCart();


    // Clear form

    document
        .getElementById("checkoutForm")
        .reset();

}