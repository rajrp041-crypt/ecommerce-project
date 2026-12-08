<?php
$host = getenv("DB_HOST") ?: "localhost";
$port = getenv("DB_PORT") ?: "5432";
$dbname = getenv("DB_NAME") ?: "ecomm";
$user = getenv("DB_USER") ?: "postgres";
$password = getenv("DB_PASSWORD");

$conn = new PDO(
    "pgsql:host=$host;port=$port;dbname=$dbname",
    $user,
    $password
);
?>