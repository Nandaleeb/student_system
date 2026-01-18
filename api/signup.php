<?php
// api/signup.php
$ALLOWED_METHODS = 'POST, OPTIONS';
require_once __DIR__ . '/_cors.php';

require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);
$name = $data['name'] ?? null;
$email = $data['email'] ?? null;
$password = $data['password'] ?? null;

if (!$name || !$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Name, email, and password required']);
    exit;
}

// Check if user already exists
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
$stmt->execute([':email' => $email]);
if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['error' => 'Email already registered']);
    exit;
}

// Hash password
$password_hash = password_hash($password, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (:name, :email, :password_hash)');
    $stmt->execute([
        ':name' => $name,
        ':email' => $email,
        ':password_hash' => $password_hash
    ]);
    // Debug: check affected rows and current DB
    $affected = $stmt->rowCount();
    $dbName = $pdo->query('select database()')->fetchColumn();
    echo json_encode(['success' => true, 'message' => 'Account created', 'affected_rows' => $affected, 'db' => $dbName]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Signup failed', 'details' => $e->getMessage()]);
}
