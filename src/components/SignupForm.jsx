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
      const data = await res.json();
      if (data.success) {
        setSignupSuccess(true);
        setSignupError("");
        setName("");
        setSignupEmail("");
        setSignupPassword("");
      } else {
        setSignupError(data.message || "Signup failed");
      }
    } catch (err) {
      setSignupError("Network error");
    }
  };



  return (
    <form className="card" onSubmit={handleSignup}>
      <h2 style={{ marginBottom: '1.5em', color: '#bc690f', fontSize: '2em', textAlign: 'center' }}>Sign Up</h2>
      <input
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
        type="password"
        id="signup_password"
        name="password"
        placeholder="Password"
        value={signupPassword}
        onChange={e => setSignupPassword(e.target.value)}
        required
        autoComplete="new-password"
      />
      <button type="submit" disabled={signupLoading} style={{ width: '100%', marginBottom: '1em' }}>
        {signupLoading ? "Creating Account..." : "Create Account"}
      </button>
      {signupError && <div className="error" style={{ width: '100%', textAlign: 'center' }}>{signupError}</div>}
      {signupSuccess && <div className="success" style={{ width: '100%', textAlign: 'center' }}>✅ Account created successfully! Please log in.</div>}
      <div style={{ marginTop: "1.5em", textAlign: 'center' }}>
        <button type="button" onClick={onBackToLogin} style={{ background: 'transparent', color: '#6366f1', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
          Back to Login
        </button>
      </div>
    </form>
  );
}
