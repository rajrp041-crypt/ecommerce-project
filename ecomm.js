let params = new URLSearchParams(window.location.search);
let category = params.get("category");

async function loadProducts(){
    let response = await fetch("php/products.php");
    let products = await response.json();
    let container = document.querySelector(".products");
    container.innerHTML = "";

    for(let product of products){
        let article = document.createElement("article");

        article.dataset.category = product.category;
        article.dataset.price = product.price;
        article.dataset.stock = product.stock > 0 ? "yes" : "no";
        article.dataset.quantity = product.stock;
        article.dataset.id = product.product_id;
        article.dataset.color = product.color;

        article.innerHTML = `
            <img>
            <p class ="itemname"></p>
            <p class ="price"></p>
            <p class ="itemnum"></p>
            <button class = "addtocart">Add to Cart</button>
        `;
        article.querySelector("img").src = product.image;
        article.querySelector(".itemname").textContent = product.name;
        article.querySelector(".price").textContent = "$" + product.price;
        article.querySelector(".itemnum").textContent = product.product_id;

        if(product.stock <= 0){
            article.querySelector("button").disabled = true;
            article.querySelector("button").textContent = "Out of Stock";
        }
        container.appendChild(article);
    }
    applyFilters();
    setupCart();
}

function updatePrice(){
    let price = document.getElementById("priceRange").value;
    document.getElementById("priceValue").textContent = price;

    //applyFilters();
}

function applyFilters(){
    let maxPrice = document.getElementById("priceRange").value;
    let inStock = document.getElementById("inStock").checked;
    let outStock = document.getElementById("outStock").checked;

    let products = document.querySelectorAll(".products article");

    for(let product of products){
        let productPrice = Number(product.dataset.price);
        let productCategory = product.dataset.category;
        let productStock = product.dataset.stock;
        if(productPrice > Number(maxPrice)){
            product.style.display = "none";
        }
        else if(category != null && category != "all" && productCategory != category){
            product.style.display = "none";
        }
        else if (inStock && !outStock && productStock === "no"){
            product.style.display = "none";
        }
        else if (outStock && !inStock && productStock === "yes"){
            product.style.display="none";
        }
        else{
            product.style.display = "";
        }
    }
}



let cart = JSON.parse(localStorage.getItem("cart")) || [];
function setupCart(){
let cartButtons = document.querySelectorAll(".addtocart");
for (let button of cartButtons){
    button.addEventListener("click", function(){
        let product = button.closest("article");

        if(product.dataset.stock === "no"){
            return;
        }
        let id = product.dataset.id;
        let name = product.querySelector(".itemname").textContent.trim();
        let price = Number(product.dataset.price);
        let image = product.querySelector("img").getAttribute("src");

        let existingItem = cart.find(item => item.id === id);
        let stock = Number(product.dataset.quantity);

        if(existingItem && existingItem.quantity >= stock){
            alert("Not enough stock available");
            return;
        }

        if (existingItem){
            existingItem.quantity++;
        }
        else{
            cart.push({id: id, name: name, price: price, image: image, quantity: 1});
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(name + "Added to Cart");
    });
}
}

loadProducts();