import React, { useState } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { deleteDisaster } from "../services/DisasterService";
import { useToast } from "../context/ToastContext";

const DeleteConfirmModal = ({ isOpen, onClose, onSuccess, disaster }) => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  if (!isOpen || !disaster) return null;

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteDisaster(disaster.id);
      toast.success(`Disaster "${disaster.disasterName}" (#${disaster.id}) deleted successfully.`);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete disaster record. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resq-modal-backdrop" onClick={onClose}>
      <div className="resq-modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "460px" }}>
        <div style={{ padding: "1.75rem", textAlign: "center" }}>
          <div style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            backgroundColor: "#FEF2F2",
            color: "#DC2626",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1.25rem",
            border: "1px solid #FCA5A5"
          }}>
            <AlertTriangle size={28} />
          </div>

          <h3 style={{ fontSize: "1.25rem", fontWeight: "800", color: "#101C35", marginBottom: "0.5rem" }}>
            Delete Incident Record?
          </h3>

          <p style={{ fontSize: "0.875rem", color: "#64748B", lineHeight: "1.5", marginBottom: "1.5rem" }}>
            Are you sure you want to permanently delete <strong>"{disaster.disasterName}" (Record #{disaster.id})</strong>? This action cannot be undone and will remove all casualty logs associated with this event.
          </p>

          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{
                backgroundColor: "#F1F5F9",
                color: "#475569",
                border: "none",
                padding: "0.65rem 1.4rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              style={{
                backgroundColor: "#DC2626",
                color: "#FFFFFF",
                border: "none",
                padding: "0.65rem 1.4rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem"
              }}
            >
              <Trash2 size={16} />
              {loading ? "Deleting Record..." : "Confirm Deletion"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
