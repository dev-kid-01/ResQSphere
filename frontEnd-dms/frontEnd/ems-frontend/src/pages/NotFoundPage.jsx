import React from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, Compass, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import FooterComponent from "../components/FooterComponent";

const NotFoundPage = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#F4F7FB" }}>
      <Navbar />
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 1.5rem",
        textAlign: "center"
      }}>
        <div style={{
          width: "72px",
          height: "72px",
          borderRadius: "20px",
          backgroundColor: "#FEF2F2",
          border: "2px solid #FCA5A5",
          color: "#E63946",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem"
        }}>
          <ShieldAlert size={36} />
        </div>
        <div style={{
          fontSize: "5rem",
          fontWeight: "900",
          color: "#101C35",
          lineHeight: "1",
          letterSpacing: "-0.04em",
          marginBottom: "0.5rem"
        }}>
          404
        </div>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "800", color: "#101C35", marginBottom: "0.75rem" }}>
          Coordinate Not Found in ResQSphere Grid
        </h2>
        <p style={{ color: "#64748B", fontSize: "0.95rem", maxWidth: "480px", lineHeight: "1.6", marginBottom: "2rem" }}>
          The disaster incident record, operational sector, or telemetry resource you are attempting to access does not exist or has been relocated.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            to="/dashboard"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "#2563EB",
              color: "#FFFFFF",
              padding: "0.7rem 1.4rem",
              borderRadius: "8px",
              fontWeight: "700",
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            Go to Command Center
          </Link>
          <Link
            to="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "#FFFFFF",
              color: "#334155",
              border: "1px solid #CBD5E1",
              padding: "0.7rem 1.4rem",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "0.9rem",
              textDecoration: "none"
            }}
          >
            <ArrowLeft size={16} /> Return to Home
          </Link>
        </div>
      </div>
      <FooterComponent />
    </div>
  );
};

export default NotFoundPage;
