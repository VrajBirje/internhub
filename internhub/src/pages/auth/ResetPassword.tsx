import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../../components/common/Button";

const passwordRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async () => {
    setError("");
    setMessage("");

    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number and special character."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage("Password reset successfully. You can now log in.");
    } catch (err: any) {
      setError(err.message || "Reset link expired or invalid");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Reset Password</h2>
          <p>
            Set a new secure password for your account. This link is valid for
            one hour.
          </p>
        </div>

        <div className="anyinput-form">
          <div className="anyinput-field">
            <label>New Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="anyinput-field">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
          {message && <p style={{ color: "green", fontSize: 13 }}>{message}</p>}

          <Button variant="primary" onClick={handleReset} fullWidth>
            Reset Password
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
