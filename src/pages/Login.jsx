import API_BASE_URL from "../api";
import "../styles/login.css";
import {
  IconFileSearch ,
  IconUser,
  IconLock,
  IconArrowRight,
} from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const token = sessionStorage.getItem("token");

    console.log("TOKEN =", token);
  }, [navigate]);
  const handleLogin = async () => {
    console.log("Login button clicked");
    try {
      console.log("Sending request...");
      const response = await fetch(`${API_BASE_URL}/api/auth/login`,  {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });
      console.log("Response received");
      const data = await response.json();
      console.log("Response data:", data);
      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }
      console.log("Navigating...");
      console.log(data);
      sessionStorage.setItem("token", data.token);

      console.log("Login successful");

      // Save the token
      sessionStorage.setItem("token", data.token);

      // Temporary while the backend is still returning /dashboard
      navigate("/pdf-comparison", { replace: true });
    } catch (error) {
      setError(error.message);
      console.error(error.message);
    }
  };
  return (
    <div className="login-page d-flex justify-content-center align-items-center">
      <div className="login-card">
        {/* Blue Top Border */}
        <div className="login-top-strip" />

        {/* Card Body */}
        <div className="login-body">
          {/* Logo + HelpFinance */}
          <div className="d-flex align-items-center mb-5 login-logo">
            <div className="logo-box">
              <IconFileSearch      size={27}   />
            </div>

            <div className="project-name">
              <h4
                className=" fw-bold mb-0"
              >
                PDF Comparison Tool
              </h4>
            </div>
          </div>

          {/* Welcome */}
          <h1 className="login-title">Welcome back</h1>

          <p className="login-subtitle">
            Sign in to continue to the PDF Comparison Tool
          </p>

          {/* Username */}
          <label className="username-label">USERNAME</label>
          <div className="position-relative mb-4">
            <IconUser size={20} className="username-icon" />
            <input
              type="text"
              className="form-control username-input"
              placeholder="Enter your username"
              value={username}
              maxLength={20}
              onChange={(e) => {
                const value = e.target.value;
                setUsername(value);
                setError("");
                if (value.length === 20) {
                  setUsernameError("Username cannot exceed 20 characters");
                  return;
                }
                if (value.length > 0 && value.length < 4) {
                  setUsernameError(
                    "Incorrect username: Username has to be atleast 4 characters.",
                  );
                  return;
                }
                if (/^\d+$/.test(value)) {
                  setUsernameError(
                    "Incorrect username: Username cannot contain only numbers.",
                  );
                  return;
                }

                if (/[^a-zA-Z0-9]/.test(value)) {
                  setUsernameError(
                    "Incorrect username: Username cannot contain  symbols.",
                  );
                  return;
                }

                setUsernameError("");
              }}
            />
            {usernameError && (
              <div className="username-error mt-2">⚠️ {usernameError}</div>
            )}
          </div>

          {/* Password */}
          <label className="password-label">PASSWORD</label>
          <div className="position-relative mb-4">
            <IconLock size={20} className="password-icon" />

            <input
              type={showPassword ? "text" : "password"}
              className="form-control password-input"
              value={password}
              maxLength={20}
              onChange={(e) => {
                const value = e.target.value;
                setPassword(value);
                setError("");
                if (value.length === 20) {
                  setPasswordError("Password cannot exceed 20 characters.");
                  return;
                }

                if (value.length < 8 && value.length > 0) {
                  setPasswordError(
                    "Password has to be atleast 8 characters long",
                  );
                  return;
                }
                if (!/[A-Za-z]/.test(value) && value.length > 0) {
                  setPasswordError(
                    "Incorrect password: password has to contain atleast one alphabet",
                  );
                  return;
                }
                if (!/[A-Z]/.test(value) && value.length > 0) {
                  setPasswordError(
                    "Incorrect password: password has to contain atleast one captial letter.",
                  );
                  return;
                }
                if (!/[a-z]/.test(value) && value.length > 0) {
                  setPasswordError(
                    "password has to contain atleast one lowercase letter.",
                  );
                }

                if (!/[!@#$%^&*(),.?":{}|<>]/.test(value) && value.length > 0) {
                  setPasswordError(
                    "Incorrect password: password has to contain atleast one symbol.",
                  );
                  return;
                }

                if (!/[0-9]/.test(value) && value.length > 0) {
                  setPasswordError(
                    "Incorrect password: password has to contain atleast one number",
                  );
                  return;
                }

                setPasswordError("");
              }}
              placeholder="Enter your password"
            />
            <div className="form-check mt-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="showPassword"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />

              <label
                className="form-check-label show-password-label"
                htmlFor="showPassword"
              >
                Show Password
              </label>
            </div>
            {passwordError && (
              <div className="password-error mt-2">⚠️ {passwordError}</div>
            )}
          </div>

          <div className="forgot-password-container">
            <Link to="/forgot-password" className="forgot-password-link">
              Forgot Password?
            </Link>
          </div>
          {error && <div className="login-error mt-2">⚠️ {error}</div>}
          {/* Button */}
          <button onClick={handleLogin} className="btn login-button">
            Sign in
            <IconArrowRight size={22} className="ms-2" />
          </button>

          {/* Sign Up */}
          <p className="signup-text">
            Don't have an account?{" "}
            <Link to="/signup" className="signup-link">
              Sign Up
            </Link>
          </p>
        </div>

        {/* Footer */}
        <div className="login-footer">
          Restricted access — authorized personnel only
        </div>
      </div>
    </div>
  );
}

export default Login;
