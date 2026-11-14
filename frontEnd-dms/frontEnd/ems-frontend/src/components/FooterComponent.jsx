import React from "react";
import { Link } from "react-router-dom";
import { PhoneCall, Mail, ShieldAlert, Heart, ExternalLink, Globe } from "lucide-react";

const FooterComponent = () => {
  return (
    <footer style={{
      backgroundColor: "#0A1122",
      color: "#94A3B8",
      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      paddingTop: "3.5rem",
      paddingBottom: "2rem",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div className="row g-4 mb-4">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)",
                border: "1.5px solid #2563EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <img src="/resqsphere-logo.svg" alt="ResQSphere" style={{ width: "22px", height: "22px" }} />
              </div>
              <span style={{ color: "#FFFFFF", fontSize: "1.25rem", fontWeight: "800" }}>
                ResQ<span style={{ color: "#E63946" }}>Sphere</span>
              </span>
            </div>
            <p style={{ fontSize: "0.875rem", lineHeight: "1.6", color: "#94A3B8", maxWidth: "340px" }}>
              ResQSphere is a next-generation unified disaster intelligence and emergency management platform connecting civil defense, rescue coordinators, and public safety teams during critical crisis events.
            </p>
            <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#10B981" }}></span>
              <span style={{ fontSize: "0.75rem", color: "#6EE7B7", fontWeight: "600" }}>
                Operational Grid: 99.98% Telemetry Uptime
              </span>
            </div>
          </div>

          {/* Quick Platform Links */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 style={{ color: "#FFFFFF", fontWeight: "700", fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1rem" }}>
              Platform
            </h6>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.875rem" }}>
              <li><Link to="/dashboard" style={{ color: "#94A3B8", textDecoration: "none" }}>Command Center</Link></li>
              <li><a href="/#features" style={{ color: "#94A3B8", textDecoration: "none" }}>Disaster Monitoring</a></li>
              <li><a href="/#analytics" style={{ color: "#94A3B8", textDecoration: "none" }}>Casualty Analytics</a></li>
              <li><a href="/#how-it-works" style={{ color: "#94A3B8", textDecoration: "none" }}>Response Workflow</a></li>
            </ul>
          </div>

          {/* Emergency Protocols */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 style={{ color: "#FFFFFF", fontWeight: "700", fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1rem" }}>
              Protocols
            </h6>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.875rem" }}>
              <li><span style={{ color: "#94A3B8" }}>Flood Evacuation</span></li>
              <li><span style={{ color: "#94A3B8" }}>Seismic Triage</span></li>
              <li><span style={{ color: "#94A3B8" }}>Cyclone Preparedness</span></li>
              <li><span style={{ color: "#94A3B8" }}>Wildfire Containment</span></li>
            </ul>
          </div>

          {/* Emergency Contact & Hotline */}
          <div className="col-lg-4 col-md-6">
            <h6 style={{ color: "#FFFFFF", fontWeight: "700", fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1rem" }}>
              Emergency Operations Desk
            </h6>
            <div style={{
              backgroundColor: "rgba(230, 57, 70, 0.08)",
              border: "1px solid rgba(230, 57, 70, 0.25)",
              borderRadius: "10px",
              padding: "1rem",
              marginBottom: "1rem"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#F87171", fontWeight: "700", fontSize: "0.85rem", marginBottom: "0.35rem" }}>
                <PhoneCall size={16} />
                24/7 Global Crisis Dispatch Hotline
              </div>
              <div style={{ color: "#FFFFFF", fontSize: "1.1rem", fontWeight: "800", letterSpacing: "0.02em" }}>
                1-800-RESQ-911 / +1 (800) 737-7911
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.85rem" }}>
              <Mail size={16} style={{ color: "#3B82F6" }} />
              <span>operations@resqsphere.io</span>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: "rgba(255, 255, 255, 0.08)", margin: "2rem 0 1.5rem" }} />

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          fontSize: "0.8rem",
          color: "#64748B"
        }}>
          <div>
            &copy; {new Date().getFullYear()} ResQSphere Platform. All rights reserved. Built for public safety and rapid humanitarian response.
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;
