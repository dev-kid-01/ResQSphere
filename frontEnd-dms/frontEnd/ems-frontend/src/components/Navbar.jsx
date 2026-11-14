import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldAlert, Activity, LayoutDashboard, LogIn, UserPlus, LogOut, Menu, X, Radio } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav style={{
      backgroundColor: "#101C35",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      backdropFilter: "blur(12px)",
    }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0.85rem 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        {/* Logo and Brand */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
          <div style={{
            position: "relative",
            width: "38px",
            height: "38px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)",
            borderRadius: "10px",
            border: "1.5px solid #2563EB",
            boxShadow: "0 0 16px rgba(37, 99, 235, 0.3)"
          }}>
            <img src="/resqsphere-logo.svg" alt="ResQSphere Logo" style={{ width: "24px", height: "24px" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <span style={{
                color: "#FFFFFF",
                fontSize: "1.35rem",
                fontWeight: "800",
                letterSpacing: "-0.02em"
              }}>
                ResQ<span style={{ color: "#E63946" }}>Sphere</span>
              </span>
              <span style={{
                fontSize: "0.625rem",
                fontWeight: "700",
                backgroundColor: "rgba(230, 57, 70, 0.2)",
                color: "#FF6B6B",
                border: "1px solid rgba(230, 57, 70, 0.4)",
                padding: "1px 5px",
                borderRadius: "4px",
                textTransform: "uppercase",
                letterSpacing: "0.05em"
              }}>
                Live Ops
              </span>
            </div>
            <span style={{ color: "#94A3B8", fontSize: "0.7rem", fontWeight: "500" }}>
              Disaster Management & Emergency Response
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="d-none d-md-flex" style={{ alignItems: "center", gap: "1.75rem" }}>
          <Link to="/" style={{ color: "#E2E8F0", fontSize: "0.9rem", fontWeight: "600", transition: "color 0.2s" }}>
            Home
          </Link>
          <a href="/#features" style={{ color: "#94A3B8", fontSize: "0.9rem", fontWeight: "500", transition: "color 0.2s" }}>
            Capabilities
          </a>
          <a href="/#analytics" style={{ color: "#94A3B8", fontSize: "0.9rem", fontWeight: "500", transition: "color 0.2s" }}>
            Global Impact
          </a>
          <a href="/#about" style={{ color: "#94A3B8", fontSize: "0.9rem", fontWeight: "500", transition: "color 0.2s" }}>
            Mission
          </a>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.3)",
            padding: "0.3rem 0.65rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            color: "#34D399",
            fontWeight: "600"
          }}>
            <span style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "#10B981",
              boxShadow: "0 0 8px #10B981"
            }} />
            Monitoring 24/7
          </div>
        </div>

        {/* Right CTA / Auth controls */}
        <div className="d-none d-md-flex" style={{ alignItems: "center", gap: "0.85rem" }}>
          {isAuthenticated ? (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <Link
                to="/dashboard"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backgroundColor: "#2563EB",
                  color: "#FFFFFF",
                  padding: "0.55rem 1.15rem",
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  textDecoration: "none",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.35)",
                  transition: "all 0.2s"
                }}
              >
                <LayoutDashboard size={16} />
                Command Center
              </Link>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                paddingLeft: "0.75rem",
                borderLeft: "1px solid rgba(255, 255, 255, 0.15)"
              }}>
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#1E293B",
                  border: "1.5px solid #3B82F6",
                  color: "#FFFFFF",
                  fontSize: "0.8rem",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  {user?.fullName?.charAt(0) || "U"}
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#94A3B8",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.85rem",
                    padding: "0.4rem",
                    borderRadius: "6px",
                    transition: "color 0.2s"
                  }}
                  title="Sign Out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Link
                to="/login"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "#E2E8F0",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  padding: "0.5rem 0.85rem",
                  borderRadius: "6px",
                  textDecoration: "none",
                  transition: "color 0.2s"
                }}
              >
                <LogIn size={16} />
                Sign In
              </Link>
              <Link
                to="/register"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  backgroundColor: "#E63946",
                  color: "#FFFFFF",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  padding: "0.55rem 1.1rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(230, 57, 70, 0.35)",
                  transition: "all 0.2s"
                }}
              >
                <UserPlus size={16} />
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="d-md-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#FFFFFF",
            cursor: "pointer",
            padding: "0.5rem",
            display: "flex",
            alignItems: "center"
          }}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: "#0D1527",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "1.25rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}>
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: "#FFFFFF", fontWeight: "600", fontSize: "0.95rem" }}
          >
            Home
          </Link>
          <a
            href="/#features"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: "#94A3B8", fontWeight: "500", fontSize: "0.95rem" }}
          >
            Capabilities
          </a>
          <a
            href="/#analytics"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: "#94A3B8", fontWeight: "500", fontSize: "0.95rem" }}
          >
            Global Impact
          </a>
          <a
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: "#94A3B8", fontWeight: "500", fontSize: "0.95rem" }}
          >
            Mission
          </a>
          <hr style={{ borderColor: "rgba(255, 255, 255, 0.1)", margin: "0.5rem 0" }} />
          {isAuthenticated ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  backgroundColor: "#2563EB",
                  color: "#FFFFFF",
                  padding: "0.65rem 1rem",
                  borderRadius: "8px",
                  textAlign: "center",
                  fontWeight: "600"
                }}
              >
                Go to Command Center
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                style={{
                  backgroundColor: "transparent",
                  color: "#EF4444",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  padding: "0.6rem 1rem",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
              >
                Sign Out ({user?.fullName})
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: "#FFFFFF",
                  textAlign: "center",
                  padding: "0.6rem 1rem",
                  fontWeight: "600"
                }}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  backgroundColor: "#E63946",
                  color: "#FFFFFF",
                  textAlign: "center",
                  padding: "0.65rem 1rem",
                  borderRadius: "8px",
                  fontWeight: "600"
                }}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
