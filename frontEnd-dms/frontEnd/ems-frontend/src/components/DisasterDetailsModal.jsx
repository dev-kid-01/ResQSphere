import React from "react";
import { X, MapPin, Calendar, Users, AlertTriangle, ShieldCheck, Edit3, Trash2, Clock } from "lucide-react";

const DisasterDetailsModal = ({ disaster, isOpen, onClose, onEdit, onDelete }) => {
  if (!isOpen || !disaster) return null;

  const calculateDuration = () => {
    if (!disaster.startDate) return "Ongoing";
    const start = new Date(disaster.startDate);
    const end = disaster.endDate ? new Date(disaster.endDate) : new Date();
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} Day(s)${!disaster.endDate ? " (Active)" : ""}`;
  };

  return (
    <div className="resq-modal-backdrop" onClick={onClose}>
      <div className="resq-modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "620px" }}>
        {/* Header */}
        <div style={{
          padding: "1.25rem 1.5rem",
          borderBottom: "1px solid #E2E8F0",
          backgroundColor: "#101C35",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
              <span className="type-badge" style={{ backgroundColor: "rgba(255, 255, 255, 0.15)", color: "#FFFFFF", borderColor: "rgba(255, 255, 255, 0.2)" }}>
                {disaster.disasterType || "Disaster"}
              </span>
              <span className={`badge-status ${(disaster.status || "active").toLowerCase().replace(" ", "-")}`}>
                <span className="pulse-dot"></span>
                {disaster.status || "Active"}
              </span>
            </div>
            <h3 style={{ fontSize: "1.35rem", fontWeight: "800", margin: 0 }}>
              {disaster.disasterName}
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#94A3B8", fontSize: "0.85rem", marginTop: "0.3rem" }}>
              <MapPin size={14} color="#38BDF8" />
              <span>{disaster.location || "Global Coordinates"}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#94A3B8",
              cursor: "pointer",
              padding: "4px"
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: "1.5rem" }}>
          {/* Key Metrics Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.85rem", marginBottom: "1.5rem" }}>
            <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "10px", padding: "0.85rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "#64748B", fontSize: "0.75rem", fontWeight: "600" }}>
                <Users size={14} color="#E63946" /> Total Casualties
              </div>
              <div style={{ fontSize: "1.35rem", fontWeight: "800", color: "#101C35", marginTop: "0.25rem" }}>
                {parseInt(disaster.deathCount, 10).toLocaleString() || disaster.deathCount || "0"}
              </div>
            </div>

            <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "10px", padding: "0.85rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "#64748B", fontSize: "0.75rem", fontWeight: "600" }}>
                <Calendar size={14} color="#2563EB" /> Incident Start
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: "700", color: "#101C35", marginTop: "0.4rem" }}>
                {disaster.startDate || "N/A"}
              </div>
            </div>

            <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "10px", padding: "0.85rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "#64748B", fontSize: "0.75rem", fontWeight: "600" }}>
                <Clock size={14} color="#10B981" /> Event Span
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: "700", color: "#101C35", marginTop: "0.4rem" }}>
                {calculateDuration()}
              </div>
            </div>
          </div>

          {/* Incident Timeline */}
          <div style={{ marginBottom: "1.5rem" }}>
            <h5 style={{ fontSize: "0.85rem", fontWeight: "700", color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.6rem" }}>
              Incident Timeline & Duration
            </h5>
            <div style={{ backgroundColor: "#F1F5F9", borderRadius: "8px", padding: "0.85rem", fontSize: "0.875rem", color: "#334155" }}>
              <strong>Began:</strong> {disaster.startDate || "Unspecified"} &nbsp;&bull;&nbsp;{" "}
              <strong>Concluded:</strong> {disaster.endDate || "Ongoing / Field Monitoring"}
            </div>
          </div>

          {/* Situation Report / Description */}
          <div style={{ marginBottom: "1.5rem" }}>
            <h5 style={{ fontSize: "0.85rem", fontWeight: "700", color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.6rem" }}>
              Situation Report & Field Intelligence
            </h5>
            <div style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              padding: "1rem",
              fontSize: "0.9rem",
              lineHeight: "1.6",
              color: "#334155",
              minHeight: "80px"
            }}>
              {disaster.description || "No tactical briefing or situation report has been recorded yet for this incident."}
            </div>
          </div>

          {/* Footer Actions */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2E8F0", paddingTop: "1rem" }}>
            <button
              onClick={() => {
                onClose();
                onDelete(disaster);
              }}
              style={{
                backgroundColor: "transparent",
                color: "#DC2626",
                border: "1px solid rgba(220, 38, 38, 0.3)",
                padding: "0.55rem 1rem",
                borderRadius: "8px",
                fontSize: "0.85rem",
                fontWeight: "600",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                cursor: "pointer"
              }}
            >
              <Trash2 size={15} /> Delete Record
            </button>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button
                onClick={onClose}
                style={{
                  backgroundColor: "#F1F5F9",
                  color: "#475569",
                  border: "none",
                  padding: "0.55rem 1.15rem",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onEdit(disaster);
                }}
                style={{
                  backgroundColor: "#2563EB",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "0.55rem 1.25rem",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: "700",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  cursor: "pointer"
                }}
              >
                <Edit3 size={15} /> Edit Record
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisasterDetailsModal;
