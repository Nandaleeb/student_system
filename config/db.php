<?php
 $host     = "127.0.0.1";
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
    http_response_code(500);
    header("Content-Type: application/json; charset=UTF-8");
    echo json_encode([
        'success' => false,
        'error' => 'DB connection failed',
        'details' => $e->getMessage(),
    ]);
    exit;
}
if (!isset($pdo) || !$pdo) { error_log('PDO is null after connection attempt'); }
