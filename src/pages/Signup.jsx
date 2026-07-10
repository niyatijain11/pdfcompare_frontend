import API_BASE_URL from "../api";
import "../styles/signup.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  IconArrowRight,
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconFileSearch ,
  IconUser,
} from "@tabler/icons-react";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [accountCreated, setAccountCreated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
    setError("");
  };

  const handleSignup = async (event) => {
    event.preventDefault();
    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[A-Za-z ]+$/.test(form.fullName.trim())) {
      setError("Full name should contain alphabets only.");
      return;
    }

    if (form.fullName.trim().length > 30) {
      setError("Full name cannot exceed 30 characters.");
      return;
    }

    if (form.username.trim().length < 4) {
      setError("Username must be at least 4 characters.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (!/[A-Za-z]/.test(form.password)) {
      setError("Password must contain at least 1 alphabet.");
      return;
    }

    if (!/[A-Z]/.test(form.password)) {
      setError("Password must contain at least 1 capital letter.");
      return;
    }

    if (!/[a-z]/.test(form.password)) {
      setError("Password must contain at least 1 lowercase letter.");
      return;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.password)) {
      setError("Password must contain at least 1 symbol.");
      return;
    }

    if (!/[0-9]/.test(form.password)) {
      setError("Password must contain at least 1 number.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (form.email.length > 50) {
      setError("Email cannot exceed 50 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: form.fullName,
        username: form.username,
        password: form.password,
        email: form.email,
        confirmPassword: form.confirmPassword,
      }),
    });
    const data = await response.json();
    if (data.success) {
      alert("Account created successfully!");
      navigate("/", { replace: true });
    } else {
      setError(data.message);
    }

    const savedAccounts = JSON.parse(
      localStorage.getItem("helpFinanceAccounts") || "[]",
    );
    const nextAccounts = [
      ...savedAccounts.filter((account) => account.email !== form.email),
      {
        fullName: form.fullName.trim(),
        email: form.email,
        username: form.username.trim(),
        password: form.password,
      },
    ];
    localStorage.setItem("helpFinanceAccounts", JSON.stringify(nextAccounts));

    setAccountCreated(true);
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  const fieldStyle = {
    height: "38px",
    borderRadius: "12px",
    paddingLeft: "50px",
    paddingRight: "50px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#fbfdff",
    color: "#111827",
    fontSize: "14px",
    boxShadow: "inset 0 1px 2px rgba(15, 23, 42, 0.03)",
  };

  const labelStyle = {
    color: "#4b5563",
    display: "block",
    fontSize: "12px",
    letterSpacing: "0.04em",
    marginBottom: "5px",
  };

  const iconStyle = {
    position: "absolute",
    top: "9px",
    left: "18px",
  };

  return (
    <div className="signup-page d-flex justify-content-center align-items-center px-3">
      {accountCreated && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "fixed",
            top: "28px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 50,
            minWidth: "260px",
            padding: "16px 24px",
            borderRadius: "12px",
            backgroundColor: "#f3f4f6",
            border: "1px solid #e5e7eb",
            boxShadow: "0 16px 34px rgba(15, 23, 42, 0.12)",
            color: "#111827",
            fontSize: "15px",
            fontWeight: "700",
            textAlign: "center",
          }}
        >
          Account created
        </div>
      )}

      <div className="signup-card">
        <div className="signup-top-strip" />

        <form onSubmit={handleSignup} className="signup-body">
          <div className="d-flex align-items-center signup-logo">
            <div className="signup-logo-box">
              <IconFileSearch  size={23} color="white" stroke={1.8} />
            </div>

            <div>
              <h4 className="signup-project-name">Pdf Comparison Tool</h4>
              <p className="signup-project-subtitle"></p>
            </div>
          </div>

          <h1 className="signup-title">Sign Up</h1>
          <p className="signup-subtitle">
            Create your account to start comparing documents.
          </p>

          <label className="fullname-label">FULL NAME</label>
          <div className="position-relative fullname-container">
            <IconUser size={20} className="fullname-icon" />
            <input
              type="text"
              className="form-control fullname-input"
              placeholder="Enter your full name"
              value={form.fullName}
              maxLength={30}
              onChange={(event) => updateField("fullName", event.target.value)}
            />
          </div>

          <label className="email-label">EMAIL ADDRESS</label>
          <div className="position-relative email-container">
            <IconMail size={20} className="email-icon" />
            <input
              type="text"
              className="form-control email-input"
              placeholder="Enter your email address"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </div>

          <label className="username-label">USERNAME</label>
          <div className="position-relative username-container">
            <IconUser size={20} className="username-icon" />
            <input
              type="text"
              className="form-control username-input"
              placeholder="Choose a username"
              value={form.username}
              maxLength={20}
              onChange={(event) => updateField("username", event.target.value)}
            />
          </div>

          <label className="password-label">PASSWORD</label>
          <div className="position-relative password-container">
            <IconLock size={20} className="password-icon" />
            <input
              type={showPassword ? "text" : "password"}
              className="form-control password-input"
              placeholder="Create a password"
              value={form.password}
              maxLength={32}
              onChange={(event) => updateField("password", event.target.value)}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((visible) => !visible)}
              style={{
                position: "absolute",
                top: "5px",
                right: "16px",
                border: 0,
                background: "transparent",
                color: "#9ca3af",
                padding: "2px",
              }}
            >
              {showPassword ? <IconEye size={20} /> : <IconEyeOff size={20} />}
            </button>
          </div>

          <label className="confirm-password-label">CONFIRM PASSWORD</label>
          <div className="position-relative confirm-password-container">
            <IconLock size={20} className="confirm-password-icon" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              className="form-control confirm-password-input"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              maxLength={32}
              onChange={(event) =>
                updateField("confirmPassword", event.target.value)
              }
            />
            <button
              type="button"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              style={{
                position: "absolute",
                top: "5px",
                right: "16px",
                border: 0,
                background: "transparent",
                color: "#9ca3af",
                padding: "2px",
              }}
            >
              {showConfirmPassword ? (
                <IconEye size={20} />
              ) : (
                <IconEyeOff size={20} />
              )}
            </button>
          </div>

          {error && (
            <p className="mb-3" style={{ color: "#dc3545", fontSize: "13px" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={accountCreated}
            className="btn signup-button"
          >
            Create Account
            <IconArrowRight size={22} className="ms-2" />
          </button>

          <p className="signup-text">
            Already have an account?{" "}
            <Link to="/" className="signup-link">
              Sign In
            </Link>
          </p>
        </form>

        <div
          className="text-center"
          style={{
            padding: "13px",
            backgroundColor: "#fafafa",
            color: "#9ca3af",
            fontSize: "14px",
            borderTop: "1px solid #f1f5f9",
          }}
        >
          Restricted access — authorized personnel only
        </div>
      </div>
    </div>
  );
}

export default Signup;
