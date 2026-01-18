<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// CORS + OPTIONS
$ALLOWED_METHODS = 'POST, OPTIONS';
require_once __DIR__ . '/_cors.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
if (!isset($_SESSION['user_id'])) {
    header("Content-Type: application/json; charset=UTF-8");
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized: Please log in.']);
    exit;
}

require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);
$student_id = $data['student_id'] ?? null;
$first_name = $data['first_name'] ?? null;
$last_name  = $data['last_name'] ?? null;
$email      = $data['email'] ?? null;
$phone      = $data['phone'] ?? null;

if (!$student_id || !$first_name || !$last_name) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "student_id, first_name, last_name are required"]);
  exit;
}

try {
  $sql = "INSERT INTO students (student_id, first_name, last_name, email, phone)
          VALUES (?, ?, ?, ?, ?)";
  $stmt = $pdo->prepare($sql);
  $stmt->execute([$student_id, $first_name, $last_name, $email, $phone]);

  echo json_encode(["success" => true, "message" => "Student added"]);
} catch (Exception $e) {
  http_response_code(500);
  echo json_encode(["success" => false, "message" => "Failed to add student", "error" => $e->getMessage()]);
}
