import { useEffect, useState } from "react";
import Header from "../components/Header";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

export default function Auth() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/check_session.php", { credentials: "include" });
        const data = await res.json();
        setLoggedIn(!!data.loggedIn);
      } catch {
        setLoggedIn(false);
      }
    };
    checkSession();
  }, []);

  // If logged in, you can redirect later (optional)
  if (loggedIn) {
    return (
      <div className="page-wrapper">
        <Header />
        <p>You are already logged in. Go to Students page.</p>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <Header />

      {!showSignup ? (
        <div className="login-backdrop">
          <div className="modal-header">Student Management System</div>
          <LoginForm setLoggedIn={setLoggedIn} onShowSignup={() => setShowSignup(true)} />
        </div>
      ) : (
        <div className="modal-backdrop">
          <div className="modal-header">Student Management System</div>
          <SignupForm onBackToLogin={() => setShowSignup(false)} />
        </div>
      )}
    </div>
  );
}
