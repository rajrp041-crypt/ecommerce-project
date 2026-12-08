<?php
session_start();

if(empty($_SESSION["admin"])){
    echo json_encode(["success" => false, "message" => "Access Denied"]);
    exit;
}
require "database.php";

$product = json_decode(file_get_contents("php://input"), true);
$stock = filter_var($product["stock"] ?? null, FILTER_VALIDATE_INT);

if($stock === false || $stock < 0){
    echo json_encode(["success" => false, "message" => "Invalid Stock Quantity"]);
    exit;
}

$sql = "UPDATE products
        SET stock = ?
        WHERE product_id = ? AND category = ?";

$stmt = $conn->prepare($sql);

$stmt -> execute([
    $stock,
    $product["id"],
    $product["category"]
]);

if($stmt -> rowCount() > 0){
    echo json_encode(["success" => true, "message" => "Inventory Updated"]);
}
else{
    echo json_encode (["success" => false, "message" => "Product Not Found"]);
}
?>