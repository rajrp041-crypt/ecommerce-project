let cart = JSON.parse(localStorage.getItem("cart")) || [];
function displayCart(){
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    if (cart.length === 0){
        cartItems.textContent = "Your shopping cart is empty";
    }
    
    for(let i=0; i<cart.length; i++){
        let item = cart[i];
        cartItems.innerHTML += `
            <article class ="cartproduct">
                <img src="${item.image}">
                <div class = "productinfo">
                    <h3>${item.name}</h3>
                    <p>Item #${item.id}</p>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <div class = "quantity">
                    <button onclick = "decreaseQuantity(${i})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick = "increaseQuantity(${i})">+</button>
                </div>
                    <button class = "removebutton" onclick="removeItem(${i})">
                        Remove 
                    </button>

                <div class = "itemtotal">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </article>
        `;
    }
    calculateTotal();
}

async function increaseQuantity(index){
    let response = await fetch("php/products.php");
    let products = await response.json();

    let product = products.find(p => p.product_id == cart[index].id);

    if(!product || cart[index].quantity >= product.stock){
        alert("Out of stock");
        return;
    }
    
    cart[index].quantity++;
    saveCart();
}

function decreaseQuantity(index){
    if(cart[index].quantity > 1){
        cart[index].quantity --;
    }
    saveCart();
}

function removeItem(index){
    cart.splice(index, 1);
    saveCart();
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function calculateTotal(){
    let subtotal = 0;
    for (let item of cart){
        subtotal += item.price * item.quantity;
    }
    let tax = Math.round(subtotal * 0.06625 * 100)/100;
    let total = subtotal + tax;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);

    document.getElementById("tax").textContent = tax.toFixed(2);

    document.getElementById("total").textContent = total.toFixed(2);
}

displayCart();