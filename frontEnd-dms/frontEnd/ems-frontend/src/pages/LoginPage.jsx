import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, ShieldAlert, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const LoginPage = () => {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please enter both email address and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await login(formData.email, formData.password);
      toast.success(`Welcome back, ${res.user.fullName || "Commander"}!`);
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Login failed:", err);
      const msg = err.response?.data?.message || "Invalid credentials. Please verify your email and password.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (email, password) => {
    setFormData((prev) => ({
      ...prev,
      email,
      password,
    }));
    setError("");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", backgroundColor: "#0D1527" }}>
      {/* Left Column: Disaster Command Visual / Branding */}
      <div
        className="d-none d-lg-flex col-lg-6"
        style={{
          position: "relative",
          background: "linear-gradient(135deg, #101C35 0%, #0A1122 100%)",
          borderRight: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "3.5rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
          overflow: "hidden"
        }}
      >
        {/* Glow */}
        <div style={{
          position: "absolute",
          top: "10%",
          left: "-15%",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none"
        }} />

        {/* Top Logo */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)",
              border: "1.5px solid #2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <img src="/resqsphere-logo.svg" alt="ResQSphere" style={{ width: "26px", height: "26px" }} />
            </div>
            <span style={{ color: "#FFFFFF", fontSize: "1.45rem", fontWeight: "800", letterSpacing: "-0.02em" }}>
              ResQ<span style={{ color: "#E63946" }}>Sphere</span>
            </span>
          </Link>
        </div>

        {/* Center Quote / Telemetry Box */}
        <div style={{ position: "relative", zIndex: 1, maxWidth: "480px" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            backgroundColor: "rgba(230, 57, 70, 0.15)",
            border: "1px solid rgba(230, 57, 70, 0.35)",
            padding: "0.3rem 0.75rem",
            borderRadius: "9999px",
            color: "#FFA8A8",
            fontSize: "0.75rem",
            fontWeight: "700",
            marginBottom: "1.25rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}>
            Secure Command Gateway
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: "800", lineHeight: "1.25", marginBottom: "1rem" }}>
            Rapid Intelligence When Every Second Matters.
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: "1.6" }}>
            ResQSphere provides encrypted access to real-time disaster tracking, multi-agency triage dashboards, and casualty logistics records.
          </p>

          <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#CBD5E1", fontSize: "0.85rem" }}>
              <CheckCircle2 size={16} color="#10B981" /> Encrypted Session Authentication
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#CBD5E1", fontSize: "0.85rem" }}>
              <CheckCircle2 size={16} color="#10B981" /> Role-Based Field Access Control
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#CBD5E1", fontSize: "0.85rem" }}>
              <CheckCircle2 size={16} color="#10B981" /> Live Sync with Disaster Database
            </div>
          </div>
        </div>

        {/* Bottom copyright info */}
        <div style={{ position: "relative", zIndex: 1, fontSize: "0.8rem", color: "#64748B" }}>
          ResQSphere Platform v2.4 • Emergency Operations Network
        </div>
      </div>

      {/* Right Column: Sign In Form */}
      <div
        className="col-12 col-lg-6"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2.5rem 1.5rem",
          backgroundColor: "#F4F7FB"
        }}
      >
        <div style={{ width: "100%", maxWidth: "440px" }}>
          {/* Mobile Logo Header */}
          <div className="d-lg-none text-center mb-4">
            <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
              <img src="/resqsphere-logo.svg" alt="ResQSphere" style={{ width: "32px", height: "32px" }} />
              <span style={{ color: "#101C35", fontSize: "1.35rem", fontWeight: "800" }}>
                ResQ<span style={{ color: "#E63946" }}>Sphere</span>
              </span>
            </Link>
          </div>

          {/* Form Card */}
          <div style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            boxShadow: "0 10px 25px -5px rgba(16, 28, 53, 0.08)",
            padding: "2.25rem 2rem"
          }}>
            <div style={{ marginBottom: "1.75rem" }}>
              <h2 style={{ fontSize: "1.65rem", fontWeight: "800", color: "#101C35", letterSpacing: "-0.02em" }}>
                Sign In to ResQSphere
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                Access operational disaster records and emergency controls.
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div style={{
                backgroundColor: "#FEF2F2",
                border: "1px solid #FCA5A5",
                borderRadius: "8px",
                padding: "0.75rem 1rem",
                color: "#991B1B",
                fontSize: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.25rem"
              }}>
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.4rem" }}>
                  Official Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@agency.gov / user@domain.com"
                    required
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.85rem 0.65rem 2.5rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.9rem",
                      outline: "none",
                      transition: "border-color 0.2s"
                    }}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                  <label style={{ fontSize: "0.825rem", fontWeight: "600", color: "#334155" }}>
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(true)}
                    style={{ background: "none", border: "none", color: "#2563EB", fontSize: "0.8rem", fontWeight: "600", cursor: "pointer" }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div style={{ position: "relative" }}>
                  <Lock size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                    style={{
                      width: "100%",
                      padding: "0.65rem 2.5rem 0.65rem 2.5rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.9rem",
                      outline: "none"
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "#94A3B8",
                      cursor: "pointer",
                      padding: 0
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
                <input
                  type="checkbox"
                  id="rememberMe"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  style={{ width: "16px", height: "16px", accentColor: "#2563EB", cursor: "pointer" }}
                />
                <label htmlFor="rememberMe" style={{ fontSize: "0.85rem", color: "#64748B", cursor: "pointer" }}>
                  Keep me authenticated for 30 days
                </label>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  backgroundColor: "#2563EB",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "0.75rem",
                  borderRadius: "8px",
                  fontSize: "0.95rem",
                  fontWeight: "700",
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.35)",
                  transition: "background-color 0.2s"
                }}
              >
                {loading ? "Authenticating Session..." : "Sign In to Command Center"}
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>

            {/* Quick Demo Credentials for Fast Testing */}
            <div style={{
              marginTop: "1.5rem",
              paddingTop: "1.25rem",
              borderTop: "1px dashed #CBD5E1",
            }}>
              <div style={{ fontSize: "0.75rem", fontWeight: "700", color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.6rem" }}>
                Fast Test Credentials (1-Click Fill)
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => handleFillDemo("admin@resqsphere.io", "Password123!")}
                  style={{
                    flex: 1,
                    backgroundColor: "#EFF6FF",
                    border: "1px solid #BFDBFE",
                    borderRadius: "6px",
                    padding: "0.4rem 0.5rem",
                    fontSize: "0.75rem",
                    color: "#1E40AF",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  Admin Demo
                </button>
                <button
                  type="button"
                  onClick={() => handleFillDemo("responder@resqsphere.io", "Password123!")}
                  style={{
                    flex: 1,
                    backgroundColor: "#F0FDF4",
                    border: "1px solid #BBF7D0",
                    borderRadius: "6px",
                    padding: "0.4rem 0.5rem",
                    fontSize: "0.75rem",
                    color: "#166534",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  Responder Demo
                </button>
              </div>
            </div>
          </div>

          {/* Registration link */}
          <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "#64748B" }}>
            Don't have an agency account?{" "}
            <Link to="/register" style={{ color: "#2563EB", fontWeight: "700", textDecoration: "none" }}>
              Register ResQSphere Credentials &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="resq-modal-backdrop">
          <div className="resq-modal-container" style={{ maxWidth: "420px", padding: "1.75rem" }}>
            <h4 style={{ fontSize: "1.25rem", fontWeight: "700", color: "#101C35", marginBottom: "0.5rem" }}>
              Reset ResQSphere Password
            </h4>
            <p style={{ fontSize: "0.875rem", color: "#64748B", lineHeight: "1.5", marginBottom: "1.25rem" }}>
              In compliance with emergency protocol, password resets are verified through your organization's designated Master Coordinator.
            </p>
            <div style={{ backgroundColor: "#F1F5F9", padding: "0.85rem", borderRadius: "8px", fontSize: "0.85rem", color: "#334155", marginBottom: "1.25rem" }}>
              For development demo access, use the demo credentials: <br />
              <strong>Email:</strong> admin@resqsphere.io <br />
              <strong>Password:</strong> Password123!
            </div>
            <button
              onClick={() => setShowForgotModal(false)}
              style={{
                width: "100%",
                backgroundColor: "#101C35",
                color: "#FFFFFF",
                border: "none",
                padding: "0.65rem",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
