<?php
session_start();
if(isset($_POST["logout"])){
    session_destroy();
    $_SESSION = [];
}
$password = getenv("PASSWORD");

if(isset($_POST["password"])){
    if($password && $_POST["password"] === $password){
        session_regenerate_id(true);
        $_SESSION["admin"] = true;
    }
    else{
        echo "Incorrect Password";
    }
}

if(empty($_SESSION["admin"])){
    echo '<h1> Admin Login </h1>';
    echo '<form method = "POST">';
    echo '<input type = "password" name = "password" placeholder = "Enter Password" required>';
    echo '<button type = "submit">Login</button>';
    echo '</form>';
    exit;
}
?>

<!DOCTYPE html>
<html>
    <head>
        <title>Admin Dashboard</title>
        <link rel="stylesheet" href = "admin.css">
    </head>
    <body>
        <header>
            <h1>Admin Dashboard</h1>
            <nav>
                <a href = "ecomhome.html">Home</a>
                <a href = "homepage.html">Shop</a>
                <a href = "cart.html">Cart</a>
                <a href = "admin.php">Admin Dashboard</a>
            </nav>
        </header>
        <form method = "POST" class = "logoutform">
            <button type = "submit" name = "logout">Logout</button>
        </form>

        <h2>Add Product</h2>

        <form id = "addProductForm">
            <input type ="number" id ="productId" placeholder="Product ID" required>

            <select id = "category">
                <option value = "electronics">Electronics</option>
                <option value = "clothing">Clothing</option>
                <option value = "healthandwellness">Health and Wellness</option>
            </select>

            <input type ="number" id="stock" placeholder ="Total Stock Quantity" min="0" required>
            <button type = "submit">Add Product</button>
        </form>

        <h2> Manage Products</h2>

        <table>
            <thead>
                <tr>
                    <th>Product ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                </tr>
            </thead>            

            <tbody id="productTable"></tbody>
        </table>

        <script src = "admin.js"></script>
    </body>
</html>