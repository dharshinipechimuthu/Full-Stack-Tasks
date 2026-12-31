
import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!email || !password) {
      setMessage("Please fill in all fields!");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setMessage("Please enter a valid email address!");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters!");
      return;
    }

    setSuccess(true);
    setMessage("Login Successful! Welcome to your account.");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-icon">🔐</div>

        <h1>Welcome Back!</h1>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

        </form>

        {message && (
          <div className={success ? "success" : "error"}>
            {message}
          </div>
        )}

        <button
          className="reset-button"
          onClick={() => {
            setEmail("");
            setPassword("");
            setMessage("");
            setSuccess(false);
          }}
        >
          Clear Fields
        </button>

        <p className="footer-text">
          Student Login Portal
        </p>

      </div>
    </div>
  );
}

export default App;
