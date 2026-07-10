import API_BASE_URL from "../api";
import "../styles/forgotpassword.css";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  IconArrowLeft,
  IconArrowRight,
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconShieldCheck,
} from "@tabler/icons-react";

function getPasswordError(password) {
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (!/[A-Za-z]/.test(password)) {
    return "Password must contain at least 1 alphabet.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least 1 capital letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least 1 lowercase letter.";
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return "Password must contain at least 1 symbol.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least 1 number.";
  }
  return "";
}

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (step !== "otp" || secondsLeft <= 0) {
      return;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [step, secondsLeft]);

  const showNotice = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 3000);
  };
  const createOtp = async () => {
    try {
      const response = await fetch(
       `${API_BASE_URL}/api/auth/forgot-password/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setOtp("");
      setSecondsLeft(60);
      setStep("otp");
      showNotice(data.message || "OTP sent successfully.");
    } catch (error) {
      showNotice(error.message);
    }
  };

  const handleEmailSubmit = (event) => {
    event.preventDefault();
    createOtp();
  };

  const handleOtpSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
       `${API_BASE_URL}/api/auth/forgot-password/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      showNotice(data.message || "OTP verified.");
      setStep("reset");
    } catch (error) {
      showNotice(error.message);
    }
  };
const handlePasswordSubmit = async (event) => {
  event.preventDefault();

  const passwordError = getPasswordError(newPassword);

  if (passwordError) {
    showNotice(passwordError);
    return;
  }

  if (newPassword !== confirmPassword) {
    showNotice("Passwords do not match.");
    return;
  }

  try {
    const response = await fetch(
     `${API_BASE_URL}/api/auth/forgot-password/reset-password`,{
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp,
          password: newPassword,
          confirmPassword,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    showNotice(data.message || "Password updated.");

    setTimeout(() => {
      navigate("/" , { replace: true });
    }, 1500);
  } catch (error) {
    showNotice(error.message);
  }
};
    

 return (
  <div className="forgot-page">

    {notice && (
      <div
        role="status"
        aria-live="polite"
        className="forgot-notice"
      >
        {notice}
      </div>
    )}

    <div className="forgot-card">

      <div className="forgot-top-strip"></div>

      <div className="forgot-body">

        {/* ---------- Logo ---------- */}

        <div className="d-flex align-items-center forgot-logo">

          <div className="logo-box">
            <IconShieldCheck
              size={30}
              color="white"
            />
          </div>

          <div>

            <h4 className="forgot-project-title">
              PDF Comparison Tool
            </h4>

            <p className="forgot-project-subtitle">
              Secure Document Analysis
            </p>

          </div>

        </div>

        {/* ---------- Heading ---------- */}

        <h1 className="forgot-title">
          Forgot Password
        </h1>

        <p className="forgot-subtitle">

          {step === "email" &&
            "Enter your registered email address"}

          {step === "otp" &&
            "Enter the OTP within one minute"}

          {step === "reset" &&
            "Create a new secure password"}

        </p>


  {step === "email" && (

<form onSubmit={handleEmailSubmit}>

<label className="email-label">
EMAIL ADDRESS
</label>

<div className="position-relative email-container">

<IconMail
size={20}
className="email-icon"
/>

<input
type="email"
className="form-control email-input"
placeholder="Enter your email address"
value={email}
onChange={(event)=>setEmail(event.target.value)}
/>

</div>

<button
type="submit"
className="btn forgot-button"
>

Send OTP

<IconArrowRight
size={22}
className="ms-2"
/>

</button>

</form>

)}

{step === "otp" && (

<form onSubmit={handleOtpSubmit}>

<label className="otp-label">
    OTP
</label>

<div className="position-relative otp-container">

    <IconLock
        size={20}
        className="otp-icon"
    />

    <input
        type="text"
        inputMode="numeric"
        className="form-control otp-input"
        placeholder="Enter 6 digit OTP"
        value={otp}
        maxLength={6}
        onChange={(event) =>
            setOtp(event.target.value.replace(/\D/g, ""))
        }
    />

</div>

<p className={`otp-timer ${secondsLeft === 0 ? "expired" : ""}`}>

    Time left : {secondsLeft}s

</p>

<button
    type="submit"
    className="btn forgot-button"
>

    Verify OTP

    <IconArrowRight
        size={22}
        className="ms-2"
    />

</button>

<button
    type="button"
    className="btn resend-button"
    onClick={createOtp}
>

    Resend OTP

</button>

</form>

)}

       {step === "reset" && (

<form onSubmit={handlePasswordSubmit}>

<label className="password-label">
    NEW PASSWORD
</label>

<div className="position-relative password-container">

    <IconLock
        size={20}
        className="password-icon"
    />

    <input
        type={showNewPassword ? "text" : "password"}
        className="form-control password-input"
        placeholder="Enter new password"
        value={newPassword}
        maxLength={32}
        onChange={(event)=>setNewPassword(event.target.value)}
    />

    <button
        type="button"
        className="password-eye-button"
        aria-label={
            showNewPassword
                ? "Hide new password"
                : "Show new password"
        }
        onClick={() =>
            setShowNewPassword(!showNewPassword)
        }
    >
        {showNewPassword ? (
            <IconEye size={20}/>
        ) : (
            <IconEyeOff size={20}/>
        )}
    </button>

</div>

<label className="password-label">
    CONFIRM PASSWORD
</label>

<div className="position-relative password-container">

    <IconLock
        size={20}
        className="password-icon"
    />

    <input
        type={
            showConfirmPassword
                ? "text"
                : "password"
        }
        className="form-control password-input"
        placeholder="Confirm new password"
        value={confirmPassword}
        maxLength={32}
        onChange={(event)=>
            setConfirmPassword(event.target.value)
        }
    />

    <button
        type="button"
        className="password-eye-button"
        aria-label={
            showConfirmPassword
                ? "Hide confirm password"
                : "Show confirm password"
        }
        onClick={() =>
            setShowConfirmPassword(
                !showConfirmPassword
            )
        }
    >
        {showConfirmPassword ? (
            <IconEye size={20}/>
        ) : (
            <IconEyeOff size={20}/>
        )}
    </button>

</div>

<button
    type="submit"
    className="btn forgot-button"
>

    Update Password

    <IconArrowRight
        size={22}
        className="ms-2"
    />

</button>

</form>

)}

 <p className="forgot-back-text">

  <Link
    to="/"
    className="forgot-back-link"
  >

    <IconArrowLeft
      size={18}
      className="me-1"
    />

    Back to Sign In

  </Link>

</p>

</div>

<div className="forgot-footer">

    Restricted access — authorized personnel only

</div>

</div>

</div>

);
}

export default ForgotPassword;