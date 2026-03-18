import React, { useState } from "react";
import "../../assets/styles/auth.scss";
import Button from "../../components/common/Button";

const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    setMessage("");

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage("Password reset link has been sent to your email.");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Forgot Password</h2>
          <p>
            Enter your registered email address. We’ll send you a link to reset
            your password.
          </p>
        </div>

        <div className="anyinput-form">
          <div className="anyinput-field">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
          {message && <p style={{ color: "green", fontSize: 13 }}>{message}</p>}

          <Button variant="primary" onClick={handleSubmit} fullWidth>
            Send Reset Link
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
