<?php
// api/check_session.php
$ALLOWED_METHODS = 'GET, OPTIONS';
require_once __DIR__ . '/_cors.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (isset($_SESSION['user_id'])) {
    echo json_encode(['loggedIn' => true, 'user' => [
        'id' => $_SESSION['user_id'],
        'name' => $_SESSION['user_name'] ?? null
    ]]);
} else {
    echo json_encode(['loggedIn' => false]);
}
