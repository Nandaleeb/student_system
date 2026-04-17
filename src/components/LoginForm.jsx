import React, { useState } from 'react';
import { apiUrl } from '../apiBase';

export default function LoginForm({ setLoggedIn, onShowSignup }) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch(apiUrl('/api/login.php'), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });
      const raw = await res.text();
      let data = {};
      try {
        data = JSON.parse(raw);
      } catch {
        data = { message: raw || 'Unexpected server response' };
      }
      if (data.success) {
        setLoginError("");
        setLoggedIn(true);
      } else {
        setLoginError(data.message || data.error || "Login failed");
      }
    } catch (err) {
      setLoginError(err?.message || "Network error");
    }
    setLoginLoading(false);
  };


  return (
    <form className="card" onSubmit={handleLogin}>
      <div className="form-title">Login</div>
      <input
        className="form-input"
        type="email"
        id="login_email"
        name="email"
        placeholder="Email"
        value={loginEmail}
        onChange={e => setLoginEmail(e.target.value)}
        required
        autoComplete="email"
      />
      <input
        className="form-input"
        type="password"
        id="login_password"
        name="password"
        placeholder="Password"
        value={loginPassword}
        onChange={e => setLoginPassword(e.target.value)}
        required
        autoComplete="current-password"
      />
      <button type="submit" disabled={loginLoading}>
        {loginLoading ? "Logging in..." : "Login"}
      </button>
      {loginError && <div className="error">{loginError}</div>}
      <a
        className="form-link"
        href="#"
        onClick={e => {
          e.preventDefault();
          onShowSignup();
        }}
      >
        Don't have an account? Sign up
      </a>
    </form>
  );
}
