let cart = JSON.parse(localStorage.getItem("cart")) || [];

let subtotal = 0;
let shipping = 0;
let tax = 0;
let discount = 0;
let total = 0;
let promo = "";

function displayOrder(){
    let orderItems = document.getElementById("orderItems");
    orderItems.innerHTML = "";
    if(cart.length === 0){
        orderItems.textContent = "Cart is Empty"
        document.getElementById("placeOrderButton").disabled = true;
    }
    for (let item of cart){
        let row = document.createElement("div");
        row.className = "orderitem";

        let name = document.createElement("span");
        name.textContent = item.name + " X " + item.quantity;

        let price = document.createElement("span");
        price.textContent = "$" + (item.price * item.quantity).toFixed(2);

        row.appendChild(name);
        row.appendChild(price);

        orderItems.appendChild(row);
    }
    calculateTotal();
}

function calculateTotal(){
    subtotal = 0;
    shipping = 0;
    discount = 0;

    for(let item of cart){
        subtotal += item.price * item.quantity;
    }
    //Delete this line
    console.log("Subtotal:", subtotal);

    let delivery = document.querySelector('input[name="delivery"]:checked').value;
    console.log("Delivery:", delivery);
    if(cart.length > 0){
        if(delivery === "nextday"){
            shipping = 9.99;
        }
        else if(subtotal < 50){
            shipping = 4.99;
        }
    }
    if(promo === "SAVE50" && subtotal >= 200){
        discount = 50;
    }

    tax = Math.round((subtotal - discount) * 0.06625 * 100)/100;
    total = subtotal + shipping + tax - discount;

    console.log("Shipping", shipping);
    console.log("Tax", tax);
    console.log("Discount", discount);
    console.log("Total", total);

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("shipping").textContent = shipping.toFixed(2);
    document.getElementById("tax").textContent = tax.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
}

function applyPromo(){
    let code = document.getElementById("promoCode").value.toUpperCase().trim();
    let message = document.getElementById("promoMessage");
    promo = "";

    if (code === "SAVE50" && subtotal >= 200){
        promo = code;

        message.textContent = "Promo Code Applied";
        message.style.color = "green";
    }
    else if (code === "SAVE50"){
        message.textContent = "Minimum purchase of $200 required";
        message.style.color = "red";
    }
    else{
        message.textContent = "Invalid Promo Code";
        message.style.color = "red";
    }
    calculateTotal();
}

async function placeOrder(event){
    event.preventDefault();
    if (cart.length === 0){
        alert ("Cart is Empty");
        return;
    }
    calculateTotal();

    let order = {
        orderNumber: "ORDER:" + Date.now(),
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        apartment: document.getElementById("apartment").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,
        zip: document.getElementById("zip").value,
        
        delivery: document.querySelector('input[name="delivery"]:checked').value,
        items: cart,
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        discount: discount,
        promo: promo,
        total: total
    };

    let response = await fetch("php/orders.php", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(order)
    });

    let result = await response.json();

    if(!response.ok || !result.success){
        alert(result.message || "Order Unsucessful");
        return;
    }

    sessionStorage.setItem("order", JSON.stringify(result.order));
    localStorage.removeItem("cart");
    
    window.location.href = "confirmation.html";
}

document.getElementById("checkoutForm").addEventListener("submit", placeOrder);
displayOrder();