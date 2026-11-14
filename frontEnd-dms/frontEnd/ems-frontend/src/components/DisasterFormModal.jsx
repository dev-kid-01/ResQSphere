import React, { useState, useEffect } from "react";
import { X, AlertCircle, Save, Flame, Waves, Wind, Activity } from "lucide-react";
import { createDisaster, updateDisaster } from "../services/DisasterService";
import { useToast } from "../context/ToastContext";

const DISASTER_TYPES = [
  "Hurricane",
  "Earthquake",
  "Flood",
  "Wildfire",
  "Cyclone",
  "Tsunami",
  "Tornado",
  "Drought",
  "Landslide",
  "General",
];

const STATUS_OPTIONS = [
  "Active",
  "Under Investigation",
  "Completed",
  "Critical",
];

const DisasterFormModal = ({ isOpen, onClose, onSuccess, initialData = null }) => {
  const toast = useToast();
  const isEditing = !!initialData?.id;

  const [formData, setFormData] = useState({
    disasterName: "",
    disasterType: "Hurricane",
    location: "",
    startDate: "",
    endDate: "",
    deathCount: "0",
    status: "Active",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        disasterName: initialData.disasterName || "",
        disasterType: initialData.disasterType || "Hurricane",
        location: initialData.location || "",
        startDate: initialData.startDate || "",
        endDate: initialData.endDate || "",
        deathCount: initialData.deathCount || "0",
        status: initialData.status || "Active",
        description: initialData.description || "",
      });
    } else {
      setFormData({
        disasterName: "",
        disasterType: "Hurricane",
        location: "",
        startDate: new Date().toISOString().split("T")[0],
        endDate: "",
        deathCount: "0",
        status: "Active",
        description: "",
      });
    }
    setError("");
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.disasterName.trim()) {
      setError("Disaster name or incident title is required.");
      return;
    }
    if (!formData.startDate) {
      setError("Start date is required.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      if (isEditing) {
        await updateDisaster(initialData.id, formData);
        toast.success(`Disaster record #${initialData.id} updated successfully.`);
      } else {
        await createDisaster(formData);
        toast.success(`Disaster "${formData.disasterName}" logged to ResQSphere.`);
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error("Save disaster error:", err);
      const msg = err.response?.data?.message || "Failed to save disaster record. Please verify input.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resq-modal-backdrop" onClick={onClose}>
      <div className="resq-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: "1.25rem 1.5rem",
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFC"
        }}>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "800", color: "#101C35" }}>
              {isEditing ? `Update Disaster Record #${initialData.id}` : "Log New Disaster Incident"}
            </h3>
            <p style={{ fontSize: "0.8rem", color: "#64748B", marginTop: "2px" }}>
              {isEditing ? "Modify situational data, casualty count, or operational status" : "Register critical coordinates and event details into ResQSphere grid"}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#94A3B8",
              cursor: "pointer",
              padding: "4px",
              borderRadius: "6px"
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} style={{ padding: "1.5rem" }}>
          {error && (
            <div style={{
              backgroundColor: "#FEF2F2",
              border: "1px solid #FCA5A5",
              borderRadius: "8px",
              padding: "0.75rem",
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

          {/* Disaster Name */}
          <div style={{ marginBottom: "1.1rem" }}>
            <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
              Disaster / Incident Name <span style={{ color: "#E63946" }}>*</span>
            </label>
            <input
              type="text"
              name="disasterName"
              value={formData.disasterName}
              onChange={handleChange}
              placeholder="e.g. Typhoon Yagi, California Palisades Wildfire"
              required
              style={{
                width: "100%",
                padding: "0.6rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid #CBD5E1",
                fontSize: "0.9rem",
                outline: "none"
              }}
            />
          </div>

          {/* Type & Status */}
          <div className="row g-3" style={{ marginBottom: "1.1rem" }}>
            <div className="col-sm-6">
              <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                Disaster Classification
              </label>
              <select
                name="disasterType"
                value={formData.disasterType}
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
                {DISASTER_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="col-sm-6">
              <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                Current Operational Status
              </label>
              <select
                name="status"
                value={formData.status}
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
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Location & Casualties */}
          <div className="row g-3" style={{ marginBottom: "1.1rem" }}>
            <div className="col-sm-7">
              <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                Geographic Location / Zone
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Derna Coastline, Libya"
                style={{
                  width: "100%",
                  padding: "0.6rem 0.85rem",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E1",
                  fontSize: "0.9rem",
                  outline: "none"
                }}
              />
            </div>

            <div className="col-sm-5">
              <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                Casualty / Death Count
              </label>
              <input
                type="text"
                name="deathCount"
                value={formData.deathCount}
                onChange={handleChange}
                placeholder="0"
                style={{
                  width: "100%",
                  padding: "0.6rem 0.85rem",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E1",
                  fontSize: "0.9rem",
                  outline: "none"
                }}
              />
            </div>
          </div>

          {/* Start Date & End Date */}
          <div className="row g-3" style={{ marginBottom: "1.1rem" }}>
            <div className="col-sm-6">
              <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                Incident Start Date <span style={{ color: "#E63946" }}>*</span>
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "0.6rem 0.85rem",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E1",
                  fontSize: "0.9rem",
                  outline: "none"
                }}
              />
            </div>

            <div className="col-sm-6">
              <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
                Incident Resolution / End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.6rem 0.85rem",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E1",
                  fontSize: "0.9rem",
                  outline: "none"
                }}
              />
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", fontSize: "0.825rem", fontWeight: "600", color: "#334155", marginBottom: "0.35rem" }}>
              Situation Report & Damage Overview
            </label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief summary of damages, infrastructure hazards, and relief progress..."
              style={{
                width: "100%",
                padding: "0.65rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid #CBD5E1",
                fontSize: "0.875rem",
                outline: "none",
                fontFamily: "inherit",
                resize: "vertical"
              }}
            />
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", borderTop: "1px solid #E2E8F0", paddingTop: "1rem" }}>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{
                backgroundColor: "#F1F5F9",
                color: "#475569",
                border: "none",
                padding: "0.6rem 1.25rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: isEditing ? "#2563EB" : "#E63946",
                color: "#FFFFFF",
                border: "none",
                padding: "0.6rem 1.4rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem"
              }}
            >
              <Save size={16} />
              {loading ? "Saving Record..." : isEditing ? "Save Changes" : "Commit Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DisasterFormModal;
