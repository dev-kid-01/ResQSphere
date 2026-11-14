import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Eye, EyeOff, ShieldCheck, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const RegisterPage = () => {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "Field Responder",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

    if (!formData.fullName.trim()) {
      setError("Please provide your full legal name or agency title.");
      return;
    }
    if (!formData.email.trim()) {
      setError("Please provide a valid official email address.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match. Please re-enter.");
      return;
    }
    if (!formData.agreeTerms) {
      setError("You must acknowledge the Emergency Operations Protocol & Terms.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await register({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        role: formData.role,
        password: formData.password,
      });

      toast.success(`Account registered! Welcome to ResQSphere, ${res.user.fullName}.`);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Registration error:", err);
      const msg = err.response?.data?.message || "Registration failed. An account with this email may already exist.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", backgroundColor: "#0D1527" }}>
      {/* Left Column: Branding / Protocol Imagery */}
      <div
        className="d-none d-lg-flex col-lg-5"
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

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            backgroundColor: "rgba(37, 99, 235, 0.2)",
            border: "1px solid rgba(37, 99, 235, 0.4)",
            padding: "0.3rem 0.75rem",
            borderRadius: "9999px",
            color: "#93C5FD",
            fontSize: "0.75rem",
            fontWeight: "700",
            marginBottom: "1.25rem",
            textTransform: "uppercase"
          }}>
            Multi-Agency Roster
          </div>
          <h2 style={{ fontSize: "1.9rem", fontWeight: "800", lineHeight: "1.3", marginBottom: "1rem" }}>
            Join the Global Disaster Coordination Network.
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "1.75rem" }}>
            Connect with municipal emergency offices, non-governmental relief agencies, and logistics centers to update disaster status in real-time.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", fontSize: "0.85rem", color: "#CBD5E1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <ShieldCheck size={18} color="#10B981" /> Official Role Identification & Badging
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <ShieldCheck size={18} color="#10B981" /> Authorized Incident Logging & Editing
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <ShieldCheck size={18} color="#10B981" /> Direct Multi-Tier Casualty Reporting
            </div>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, fontSize: "0.8rem", color: "#64748B" }}>
          ResQSphere Security Core • Compliant with Civil Protection Standards
        </div>
      </div>

      {/* Right Column: Registration Form */}
      <div
        className="col-12 col-lg-7"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2.5rem 1.5rem",
          backgroundColor: "#F4F7FB",
          overflowY: "auto"
        }}
      >
        <div style={{ width: "100%", maxWidth: "520px" }}>
          {/* Mobile Header */}
          <div className="d-lg-none text-center mb-4">
            <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
              <img src="/resqsphere-logo.svg" alt="ResQSphere" style={{ width: "32px", height: "32px" }} />
              <span style={{ color: "#101C35", fontSize: "1.35rem", fontWeight: "800" }}>
                ResQ<span style={{ color: "#E63946" }}>Sphere</span>
              </span>
            </Link>
          </div>

          <div style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            boxShadow: "0 10px 25px -5px rgba(16, 28, 53, 0.08)",
            padding: "2.25rem 2rem"
          }}>
            <div style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.65rem", fontWeight: "800", color: "#101C35", letterSpacing: "-0.02em" }}>
                Create Responder Account
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                Enter your professional details to request platform credentials.
              </p>
            </div>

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
              {/* Full Name */}
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                  Full Name / Title
                </label>
                <div style={{ position: "relative" }}>
                  <User size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Captain Marcus Vance"
                    required
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.85rem 0.6rem 2.5rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.9rem",
                      outline: "none"
                    }}
                  />
                </div>
              </div>

              {/* Email & Phone in a row */}
              <div className="row g-2" style={{ marginBottom: "1rem" }}>
                <div className="col-sm-6">
                  <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                    Email Address
                  </label>
                  <div style={{ position: "relative" }}>
                    <Mail size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="officer@agency.org"
                      required
                      style={{
                        width: "100%",
                        padding: "0.6rem 0.85rem 0.6rem 2.5rem",
                        borderRadius: "8px",
                        border: "1px solid #CBD5E1",
                        fontSize: "0.9rem",
                        outline: "none"
                      }}
                    />
                  </div>
                </div>

                <div className="col-sm-6">
                  <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                    Emergency Phone
                  </label>
                  <div style={{ position: "relative" }}>
                    <Phone size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      style={{
                        width: "100%",
                        padding: "0.6rem 0.85rem 0.6rem 2.5rem",
                        borderRadius: "8px",
                        border: "1px solid #CBD5E1",
                        fontSize: "0.9rem",
                        outline: "none"
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Role Selection */}
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                  Designated Emergency Role
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.6rem 0.85rem",
                    borderRadius: "8px",
                    border: "1px solid #CBD5E1",
                    fontSize: "0.9rem",
                    outline: "none",
                    backgroundColor: "#FFFFFF"
                  }}
                >
                  <option value="Field Responder">Field Responder (Search & Rescue / Medical)</option>
                  <option value="Emergency Coordinator">Emergency Coordinator (Logistics & Triage)</option>
                  <option value="Disaster Analyst">Disaster Analyst (Data & GIS Surveillance)</option>
                  <option value="Public Safety Officer">Public Safety Officer (Evacuation & Civil Protection)</option>
                  <option value="Administrator">Administrator (Senior Command Staff)</option>
                  <option value="Observer">Observer (Read-Only Audit)</option>
                </select>
              </div>

              {/* Password & Confirm Password */}
              <div className="row g-2" style={{ marginBottom: "1.25rem" }}>
                <div className="col-sm-6">
                  <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                    Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <Lock size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Min 6 chars"
                      required
                      style={{
                        width: "100%",
                        padding: "0.6rem 2.2rem 0.6rem 2.5rem",
                        borderRadius: "8px",
                        border: "1px solid #CBD5E1",
                        fontSize: "0.9rem",
                        outline: "none"
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#94A3B8", cursor: "pointer", padding: 0 }}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="col-sm-6">
                  <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                    Confirm Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <Lock size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat password"
                      required
                      style={{
                        width: "100%",
                        padding: "0.6rem 2.2rem 0.6rem 2.5rem",
                        borderRadius: "8px",
                        border: "1px solid #CBD5E1",
                        fontSize: "0.9rem",
                        outline: "none"
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#94A3B8", cursor: "pointer", padding: 0 }}
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", marginBottom: "1.5rem" }}>
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  style={{ width: "16px", height: "16px", accentColor: "#2563EB", cursor: "pointer", marginTop: "2px" }}
                />
                <label htmlFor="agreeTerms" style={{ fontSize: "0.8rem", color: "#64748B", cursor: "pointer", lineHeight: "1.4" }}>
                  I agree to adhere to the ResQSphere Operational Security Protocol and certify that all disaster reports will follow authorized emergency guidelines.
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  backgroundColor: "#E63946",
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
                  boxShadow: "0 4px 14px rgba(230, 57, 70, 0.35)",
                  transition: "background-color 0.2s"
                }}
              >
                {loading ? "Registering Credentials..." : "Create ResQSphere Account"}
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>
          </div>

          <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "#64748B" }}>
            Already authorized on the platform?{" "}
            <Link to="/login" style={{ color: "#2563EB", fontWeight: "700", textDecoration: "none" }}>
              Sign In to Command Center &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
