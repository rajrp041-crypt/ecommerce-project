let order = JSON.parse(sessionStorage.getItem("order"));

function displayConfirmation(){
    if(order === null){
        document.getElementById("confirmationMessage").textContent = "No order Found";
        document.getElementById("thankyou").textContent = "You have not placed an order";
        document.getElementById("confirmationlayout").style.Content = "none";
        return;
    }
    document.getElementById("ordernumber").textContent = "Order Number: " + order.orderNumber;
    document.getElementById("customername").textContent = order.firstName + " " + order.lastName;
    document.getElementById("email").textContent = order.email;
    document.getElementById("phone").textContent = order.phone;
    document.getElementById("address").textContent = order.address;
    document.getElementById("apartment").textContent = order.apartment;

    document.getElementById("citystatezip").textContent = order.city + ", " + order.state + " " + order.zip;

    if(order.delivery === "nextday"){
        document.getElementById("delivery").textContent = "Next Day Delivery";
    }
    else{
        document.getElementById("delivery").textContent = "Standard Delivery (3-5 Business Days)";
    }

    let orderItems = document.getElementById("orderItems");

    orderItems.innerHTML = "";

    for(let item of order.items){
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

    document.getElementById("subtotal").textContent = order.subtotal.toFixed(2);
    document.getElementById("shipping").textContent = order.shipping.toFixed(2);
    document.getElementById("tax").textContent = order.tax.toFixed(2);
    document.getElementById("discount").textContent = order.discount.toFixed(2);
    document.getElementById("total").textContent = order.total.toFixed(2);   
}
displayConfirmation();