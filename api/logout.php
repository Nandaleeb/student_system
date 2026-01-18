<?php
// api/logout.php
$ALLOWED_METHODS = 'POST, OPTIONS';
require_once __DIR__ . '/_cors.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
session_unset();
session_destroy();
echo json_encode(['success' => true, 'message' => 'Logged out']);
