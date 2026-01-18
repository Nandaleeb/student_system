<?php
// api/reset_password.php
$ALLOWED_METHODS = 'POST, OPTIONS';
require_once __DIR__ . '/_cors.php';

require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);
$email = $data['email'] ?? null;
$newPassword = $data['newPassword'] ?? null;

if (!$email || !$newPassword) {
    http_response_code(400);
    echo json_encode(['error' => 'Email and new password required']);
    exit;
}

// Check if user exists
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
$stmt->execute([':email' => $email]);
if (!$stmt->fetch()) {
    http_response_code(404);
    echo json_encode(['error' => 'User not found']);
    exit;
}

// Hash new password
$password_hash = password_hash($newPassword, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare('UPDATE users SET password_hash = :password_hash WHERE email = :email');
    $stmt->execute([
        ':password_hash' => $password_hash,
        ':email' => $email
    ]);
    echo json_encode(['success' => true, 'message' => 'Password reset successful']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Password reset failed', 'details' => $e->getMessage()]);
}
