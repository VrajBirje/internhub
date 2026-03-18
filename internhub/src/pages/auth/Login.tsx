import React, { useState } from "react";
import "../../assets/styles/auth.scss";
import Button from "../../components/common/Button";
import { useAppDispatch, useAppSelector } from "../../store";
import { loginUser } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const Login: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"student" | "company">("student");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { status, error } = useAppSelector((state) => state.auth);

  const handleLogin = async () => {
    try {
      const result = await dispatch(
        loginUser({ identifier, password })
      ).unwrap();

      const { userType } = result.data.user;
      const { isRegistrationComplete } = result.data;

      if (userType === "student") {
        if (!isRegistrationComplete) {
          navigate(`/auth/student-register`);
        } else {
          navigate("/student");
        }
      } else if (userType === "company") {
        if (!isRegistrationComplete) {
          navigate(`/auth/company-register`);
        } else {
          navigate("/company");
        }
      } else {
        navigate("/");
      }
    } catch (err: any) {
      alert(err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login as a {activeTab === "student" ? "Student" : "Company"}</p>
        </div>

        <div className="auth-tabs">
          <div
            className={`auth-tab ${activeTab === "student" ? "active" : ""}`}
            onClick={() => setActiveTab("student")}
          >
            Student
          </div>
          <div
            className={`auth-tab ${activeTab === "company" ? "active" : ""}`}
            onClick={() => setActiveTab("company")}
          >
            Company
          </div>
        </div>

        <div className="auth-form">
          <div className="auth-field">
            <label>Email or Username</label>
            <input
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={
                activeTab === "student"
                  ? "student@example.com"
                  : "info@techcorp.com"
              }
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <Button
            type="button"
            variant="primary"
            size="large"
            fullWidth
            // loading={status === "loading"}
            onClick={handleLogin}
          >
            Login as {activeTab}
          </Button>

          {error && <p className="error-text">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default Login;
