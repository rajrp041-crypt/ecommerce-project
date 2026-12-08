async function loadProducts(){
    let response = await fetch("php/products.php");
    let products = await response.json();

    let table = document.getElementById("productTable");
    table.innerHTML = "";

    for(let product of products){
        let row = document.createElement("tr");

        row.insertCell().textContent = product.product_id;
        row.insertCell().textContent = product.name;
        row.insertCell().textContent = product.category;
        row.insertCell().textContent = "$" + Number(product.price).toFixed(2);
        row.insertCell().textContent = product.stock;

        let actions = row.insertCell();

        actions.innerHTML = 
            "<button class = 'removebutton'>Remove</button>";
        actions.querySelector(".removebutton").addEventListener("click", function(){
            removeProduct (product.product_id, product.category);
        });
        
        table.appendChild(row);
    }
}
loadProducts();

async function updateStock(event){
    event.preventDefault();

    let product = {
        id: document.getElementById("productId").value,
        category: document.getElementById("category").value,
        stock: document.getElementById("stock").value     
    };
    let response = await fetch ("php/admindashboard.php", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(product)
    });

    let result = await response.json();
    alert(result.message);

    if(result.success){
        loadProducts();
        document.getElementById("addProductForm").reset();
    }
}

document.getElementById("addProductForm").addEventListener("submit", updateStock);

async function removeProduct(id, category){
    if(!confirm("This will make the product unavalible")){
        return;
    }
    let product = {
        id: id,
        category: category,
        stock: 0
    };

    let response = await fetch("php/admindashboard.php", {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(product)
    });
    let result = await response.json();

    alert (result.message);

    if(result.success){
        loadProducts();
    }
}

