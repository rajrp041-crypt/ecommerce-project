<?php
require "database.php";
require "email.php";
require "emailformat.php";
header("Content-Type: application/json");

$order = json_decode(file_get_contents("php://input"), true);

if(empty($order["items"])){
    echo json_encode(["success" => false, "message" => "Empty cart"]);
    exit;
}

try{
    $conn ->beginTransaction();
    
    $sql = "INSERT INTO customers
            (first_name, last_name, email, phone)
            VALUES (?, ?, ?, ?)
            RETURNING customer_id";
        
    $stmt = $conn -> prepare($sql);
    $stmt -> execute([
        $order["firstName"],
        $order["lastName"],
        $order["email"],
        $order["phone"]
    ]);
    $customerId = $stmt->fetchColumn();

    $subtotal = 0;

    foreach($order["items"] as &$item){
        $stmt = $conn->prepare(
            "SELECT * FROM products WHERE product_id = ? FOR UPDATE"
        );

        $stmt -> execute([$item["id"]]);
        $product = $stmt->fetch(PDO::FETCH_ASSOC);

        $quantity = filter_var($item["quantity"], FILTER_VALIDATE_INT);

        if(!$product || $quantity === false || $quantity <= 0
            || $quantity > $product["stock"]){
            throw new Exception("Out of Stock");
        }

        $item["price"] = (float)$product["price"];
        $item["name"] = $product["name"];
        $item["image"] = $product["image"];

        $subtotal += $item["price"] * $quantity;

        $stmt = $conn->prepare(
            "UPDATE products SET stock = stock - ?
            WHERE product_id = ?"
        );

        $stmt -> execute([$quantity, $item["id"]]);
    }
    unset($item);

    $shipping = 0;
    $discount = 0;

    if($order["delivery"] === "nextday"){
        $shipping = 9.99;
    }
    
    else if($subtotal < 50){
        $shipping = 4.99;
    }

    if($order["promo"] === "SAVE50" && $subtotal >= 200){
        $discount = 50;
    }

    $tax = round(($subtotal - $discount) * 0.06625, 2);
    $total = round($subtotal + $shipping + $tax - $discount, 2);

    $sql = "INSERT INTO orders
            (customer_id, address, apartment, city, state,
            zip, delivery, subtotal, tax, delivery_fee,
            discount, total)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            RETURNING order_id";

    $stmt = $conn->prepare($sql);
    $stmt -> execute([
        $customerId, 
        $order["address"],
        $order["apartment"],
        $order["city"],
        $order["state"],
        $order["zip"],
        $order["delivery"],
        $subtotal,
        $tax,
        $shipping,
        $discount, 
        $total
    ]);

    $orderId = $stmt->fetchColumn();

    foreach($order["items"] as $item){
        $sql = "INSERT INTO order_items
                (order_id, product_id, quantity, price)
                VALUES (?, ?, ?, ?)";
        $stmt = $conn->prepare($sql);
        $stmt -> execute([
            $orderId, 
            $item["id"],
            $item["quantity"],
            $item["price"]
        ]);
    }

    $order["orderNumber"] = "ORDER:" .$orderId;
    $order["subtotal"] = $subtotal;
    $order["shipping"] = $shipping;
    $order["discount"] = $discount;
    $order["tax"] = $tax;
    $order["total"] = $total;

    $conn -> commit();

    try{
        $subject = "New Order - " . $order["orderNumber"];
        $message = createOrderEmail($order);
        
        if(!sendOrderEmail($subject,$message)){
            error_log("Order email failed");
        }
    }
    catch(Throwable $emailError){
        error_log("Unable to send order email");
    }

    echo json_encode([
        "success" => true, 
        "order" => $order
    ]);
}
catch(Throwable $error){
    if ($conn -> inTransaction()){
        $conn->rollBack();
    }
    error_log($error->getMessage());

    echo json_encode([
        "success" => false,
        "message" => "Unable to place order"
    ]);
}
