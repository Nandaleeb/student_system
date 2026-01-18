<?php
// config/db.php

// IMPORTANT (Hosting): update these values to match your hosting MySQL details.

   $host     = "localhost";
  $db_name  = "student_system";
   $username = "root";
  $password = "";
//
// Local dev defaults:
//$host = getenv('DB_HOST') ?: "sql301.byetcluster.com";
//$db_name = getenv('DB_NAME') ?: "if0_40909305_student_system";
//$username = getenv('DB_USER') ?: "if0_40909305";
//$password = getenv('DB_PASS') ?: "";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("DB connection failed: " . $e->getMessage());
}
