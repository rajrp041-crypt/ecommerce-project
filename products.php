<?php
require "database.php";
$sql = "SELECT * FROM products ORDER BY product_id";
$result = $conn->query($sql);
$products = $result->fetchAll(PDO::FETCH_ASSOC);
header("Content-Type: application/json");
echo json_encode($products);
?>