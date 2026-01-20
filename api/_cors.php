<?php
// api/_cors.php
// Shared CORS + OPTIONS handling for both local dev and production.
//
// IMPORTANT:
// - When using cookies/sessions (credentials), Access-Control-Allow-Origin
//   cannot be "*". It must be the exact requesting origin.

header("Content-Type: application/json; charset=UTF-8");

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

// Allow any localhost port for local development
$is_localhost = $origin && preg_match('/^http:\/\/localhost(:[0-9]+)?$/', $origin);

// Your production domain (add http + https just in case)
$allowed_prod = [
  'http://localhost',
  'http://localhost:5173',
];

if ($is_localhost || in_array($origin, $allowed_prod, true)) {
  header("Access-Control-Allow-Origin: $origin");
  header('Vary: Origin');
} else if (empty($origin)) {
  // Fallback for dev tools or direct requests without Origin header
  header("Access-Control-Allow-Origin: http://localhost:5173");
}

header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// If you call this file, set $ALLOWED_METHODS before include if you want.
$methods = $ALLOWED_METHODS ?? 'GET, POST, PUT, DELETE, OPTIONS';
header("Access-Control-Allow-Methods: $methods");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}
