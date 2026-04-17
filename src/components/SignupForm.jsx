import React, { useState } from 'react';
import { apiUrl } from '../apiBase';

export default function SignupForm({ onBackToLogin }) {
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupLoading(true);
    setSignupError("");
    setSignupSuccess(false);
    try {
      const res = await fetch(apiUrl('/api/signup.php'), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({ name, email: signupEmail, password: signupPassword })
      });
      const raw = await res.text();
      let data = {};
      try {
        data = JSON.parse(raw);
      } catch {
        data = { message: raw || 'Unexpected server response' };
      }
      if (data.success) {
        setSignupSuccess(true);
        setSignupError("");
        setName("");
        setSignupEmail("");
        setSignupPassword("");
      } else {
        setSignupError(data.message || data.error || "Signup failed");
      }
    } catch (err) {
      setSignupError(err?.message || "Network error");
    }
  };

  return (
    <form className="card" onSubmit={handleSignup}>
      <div className="form-title">Sign Up</div>
      <input
        className="form-input"
        type="text"
        id="signup_name"
        name="name"
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
        autoComplete="name"
      />
      <input
        className="form-input"
        type="email"
        id="signup_email"
        name="email"
        placeholder="Email Address"
        value={signupEmail}
        onChange={e => setSignupEmail(e.target.value)}
        required
        autoComplete="email"
      />
      <input
        className="form-input"
        type="password"
        id="signup_password"
        name="password"
        placeholder="Password"
        value={signupPassword}
        onChange={e => setSignupPassword(e.target.value)}
        required
        autoComplete="new-password"
      />
      <button type="submit" disabled={signupLoading}>
        {signupLoading ? "Creating Account..." : "Create Account"}
      </button>
      {signupError && <div className="error">{signupError}</div>}
      {signupSuccess && <div className="success">✅ Account created successfully! Please log in.</div>}
      <a
        className="form-link"
        href="#"
        onClick={e => {
          e.preventDefault();
          onBackToLogin();
        }}
      >
        Back to Login
      </a>
    </form>
  );
}
