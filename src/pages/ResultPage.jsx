import API_BASE_URL from "../api";
import { IconLogout, IconArrowDown } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import "../styles/pdfcomparison.css";
import { useLocation, useNavigate } from "react-router-dom";
function ResultPage() {
  //const location = useLocation();
  const navigate = useNavigate();

  const {
  comparisonResult,
  selectedFile,
  title,
  description,
  } = location.state;

  const confirmLogout = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed");
      }

      sessionStorage.removeItem("token");

      setShowLogoutModal(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  if (!comparisonResult) {
  navigate("/pdf-comparison", { replace: true });
  return null;
  }
  



  return (
    <div className="comparison-container">
      {showLogoutModal && (
        <div className="logout-overlay">
          <div className="logout-modal">
            <h3 className="logout-title">Logout?</h3>

            <p className="logout-text">Are you sure you want to sign out?</p>

            <div className="logout-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>

              <button className="confirm-btn" onClick={confirmLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="comparison-card">
        <h2 className="section-title">Comparison Report</h2>

        <div className="summary-card">
          <div>
            <span className="summary-label">Overall Match</span>

            <h2 className="match-score">{comparisonResult.percentage}%</h2>
          </div>

          <div>
            <span className="summary-label">Order ID</span>

            <h3>#{comparisonResult.orderId}</h3>
          </div>
        </div>

        <div className="rules-list">
          {comparisonResult.results.map((rule) => (
            <div key={rule.ruleId} className="rule-card">
              <div>
                <h5>{rule.ruleCode.replaceAll("_", " ")}</h5>

                <small>Expected :{rule.expected}</small>

                <br />

                <small>Extracted :{rule.extracted}</small>
              </div>

              <span className={rule.status === "PASS" ? "pass" : "fail"}>
                {rule.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="comparison-card">
        <h2 className="section-title">Uploaded Document</h2>

        <div className="document-summary">
          <div className="document-field">
            <span className="document-label">File Name</span>

            <div className="document-value">{selectedFile?.name}</div>
          </div>

          <div className="document-field">
            <span className="document-label">Title</span>

            <div className="document-value">{title || "Not Provided"}</div>
          </div>

          <div className="document-field">
            <span className="document-label">Description</span>

            <div className="document-description">
              {description || "Not Provided"}
            </div>
          </div>
        </div>
      </div>
      <div className="result-footer">
        <button
          className="back-result-btn"
          onClick={() => navigate("/pdf-comparison")}
        >
          <IconArrowDown size={22} />
        </button>

        <button className="logout-button result-logout" onClick={handleLogout}>
          <IconLogout size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}

export default ResultPage;
