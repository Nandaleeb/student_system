// Central place to control where your PHP API lives.
//
// PRODUCTION: leave VITE_API_BASE empty so requests go to same origin.
// LOCAL DEV (XAMPP/MAMP): create a .env file in the project root with:
// VITE_API_BASE=http://localhost/student_system
//
export const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '');

export function apiUrl(path) {
  // `path` like: /api/login.php
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${clean}`;
}
