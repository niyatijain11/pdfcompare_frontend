import API_BASE_URL from "../api";
import "../styles/pdfcomparison.css";
import "../styles/logout.css";
import { useState, useEffect } from "react";
import {
  IconShieldCheck,
  IconUpload,
  IconDotsVertical,
  IconLogout,
  IconLock,
} from "@tabler/icons-react";

import { useNavigate } from "react-router-dom";

function PdfComparison() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [comparisonResult, setComparisonResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [user, setUser] = useState({
    username: "Niyati Jain",
    email: "niyati@gmail.com",
  });
  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(`${API_BASE_URL}/api/orders/history`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setHistory(data.apiData);
      }
    } catch (error) {
      console.error(error);
    }
  };
  const [comparisonComplete, setComparisonComplete] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleStartComparison = async () => {
    if (!selectedFile) {
      alert("Please upload a PDF.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("file", selectedFile);
      formData.append("orderTitle", title);
      formData.append("orderDescription", description);

      const token = sessionStorage.getItem("token");

      const response = await fetch(`${API_BASE_URL}/api/orders/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Comparison failed");
      }

      console.log(data);
      fetchHistory();
      // Go to the Result Page and pass the comparison data
      navigate("/comparison-result", {
        state: {
          comparisonResult: data.apiData,
          selectedFile,
          title,
          description,
        },
      });
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };
  const handleViewHistory = async (orderId) => {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/orders/history/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      navigate("/comparison-result", {
        state: {
          comparisonResult: {
            orderId,
            percentage: data.apiData.percentage,
            results: data.apiData.results,
          },

          selectedFile: {
            name: data.apiData.fileName,
          },

          title: "",
          description: "",
        },
      });
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="pdf-page">
      <div className="pdf-header">
        <div className="pdf-title-container">
          <div className="logo-box">
            <IconShieldCheck size={30} color="white" />
          </div>

          <h1>PDF COMPARISON TOOL</h1>
        </div>
        <p>Secure Document Analysis</p>
      </div>

      <div className="upload-layout">
        <div className="history-panel">
          <div className="history-header">
            <h2 className="history-title">History</h2>
          </div>

          <div className="history-list">
            {history.length === 0 ? (
              <div className="empty-history">
                <h4>No comparisons yet</h4>

                <p>Upload a PDF to get started.</p>
              </div>
            ) : (
              history.map((item) => (
                <div key={item.orderId} className="history-item">
                  <h5>📄 {item.fileName}</h5>

                  <p>{item.percentage}% Match</p>

                  <button
                    className="view-history-btn"
                    onClick={() => handleViewHistory(item.orderId)}
                  >
                    View
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="profile-card">
            <div className="profile-avatar">
              {user.username.charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <div className="profile-name">{user.username}</div>

              <div className="profile-email">{user.email}</div>
            </div>

            <div className="profile-menu-wrapper">
              <button
                className="profile-menu-btn"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <IconDotsVertical size={18} />
              </button>

              {showProfileMenu && (
                <div className="profile-menu">
                  <button className="profile-menu-item">
                    <IconLock size={17} />
                    Change Password
                  </button>

                  <button className="profile-menu-item" onClick={handleLogout}>
                    <IconLogout size={17} />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="upload-panel">
          <div className="workspace-top">
            {/* LEFT SIDE */}

            <div className="workspace-left">
              <h2 className="section-title">
                Details{" "}
                <span className="optional-text-heading">(Optional)</span>
              </h2>

              <label className="pdf-label">
                Title
                <span className="optional-text">(Optional)</span>
              </label>

              <input
                type="text"
                className="form-control pdf-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label className="pdf-label mt-4">
                Description
                <span className="optional-text">(Optional)</span>
              </label>

              <textarea
                rows="8"
                className="form-control pdf-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* RIGHT SIDE */}

            <div className="workspace-right">
              <h2 className="section-title">Upload Document</h2>

              <div className="upload-box">
                <IconUpload size={60} className="upload-icon" />
                <p className="upload-text">Drag & Drop your PDF</p>

                {/* Standard native file input without custom browse tags */}
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="pdf-file-input"
                />

                {selectedFile && (
                  <p className="selected-file">📄 {selectedFile.name}</p>
                )}
              </div>

              <button
                className="upload-button"
                onClick={handleStartComparison}
                disabled={loading}
              >
                {loading ? "Comparing..." : "Start Comparison"}
              </button>
            </div>
          </div>

          {/* QUICK GUIDE */}

          <div className="quick-guide">
            <h3 className="guide-title">💡 Quick Guide</h3>

            <div className="guide-item">
              💡 Upload your document, optionally add a title and description
              for easy tracking, then click <b>Start Comparison</b>.
            </div>

            <div className="guide-item">
              🕒 View your dashboard history on the left to quickly revisit,
              track, or manage your past document match scores.
            </div>
            <div className="guide-item">
              📊 Once comparison is complete, you will be redirected to an
              interactive breakdown highlighting exact differences.
            </div>
            <div className="guide-item">
              🔒 Your uploaded files are processed securely during analysis.
            </div>

            <div className="guide-item">
              📄 Our comparison engine checks text structure, paragraph
              modifications, exact matches, and subtle wording differences.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PdfComparison;
