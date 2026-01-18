<?php
// Enable error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// api/students.php
$ALLOWED_METHODS = 'GET, DELETE, PUT, OPTIONS';
require_once __DIR__ . '/_cors.php';

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
  // Start session and check authentication
  if (session_status() === PHP_SESSION_NONE) {
    session_start();
  }
  if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized: Please log in.']);
    exit;
  }
  require_once __DIR__ . '/../config/db.php';
  // Parse input
  $input = json_decode(file_get_contents('php://input'), true);
  $id = isset($input['id']) ? intval($input['id']) : 0;
  if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid student id']);
    exit;
  }
  $fields = ['student_id', 'first_name', 'last_name', 'email', 'phone'];
  $updates = [];
  $params = [];
  foreach ($fields as $field) {
    if (isset($input[$field])) {
      $updates[] = "$field = ?";
      $params[] = $input[$field];
    }
  }
  if (empty($updates)) {
    http_response_code(400);
    echo json_encode(['error' => 'No fields to update']);
    exit;
  }
  $params[] = $id;
  try {
    $stmt = $pdo->prepare('UPDATE students SET ' . implode(', ', $updates) . ' WHERE id = ?');
    $stmt->execute($params);
    if ($stmt->rowCount() > 0) {
      echo json_encode(['success' => true]);
    } else {
      http_response_code(404);
      echo json_encode(['error' => 'Student not found or no changes made']);
    }
  } catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Update failed', 'details' => $e->getMessage()]);
  }
  exit;
}
// Start session and check authentication
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized: Please log in.']);
    exit;
}

require_once __DIR__ . '/../config/db.php';


if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
  // Parse id from query string
  $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
  if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid student id']);
    exit;
  }
  try {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
    $stmt->execute([$id]);
    if ($stmt->rowCount() > 0) {
      echo json_encode(['success' => true]);
    } else {
      http_response_code(404);
      echo json_encode(['error' => 'Student not found']);
    }
  } catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Delete failed', 'details' => $e->getMessage()]);
  }
  exit;
}

try {
  $stmt = $pdo->query('SELECT id, student_id, first_name, last_name, email, phone, created_at FROM students ORDER BY id DESC');
  $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
  echo json_encode($students);
} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(['error' => 'Query failed', 'details' => $e->getMessage()]);
}
