import React, { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  Activity,
  Plus,
  Search,
  Filter,
  Eye,
  Edit3,
  Trash2,
  Calendar,
  MapPin,
  Users,
  AlertTriangle,
  ArrowUpDown,
  LogOut,
  BarChart3,
  Flame,
  Waves,
  Wind,
  Layers,
  CheckCircle2,
  Bell,
  Menu,
  X,
  RefreshCw,
  Compass,
  FileText
} from "lucide-react";
import { getDisasters } from "../services/DisasterService";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import DisasterFormModal from "../components/DisasterFormModal";
import DisasterDetailsModal from "../components/DisasterDetailsModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sortBy, setSortBy] = useState("date-desc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 6;

  // Active Tab
  const [activeTab, setActiveTab] = useState("records"); // "records", "analytics", "alerts"

  // Modals state
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingDisaster, setEditingDisaster] = useState(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [viewingDisaster, setViewingDisaster] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingDisaster, setDeletingDisaster] = useState(null);

  // Mobile sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchDisasters = async () => {
    try {
      setRefreshing(true);
      const res = await getDisasters();
      setDisasters(res.data || []);
    } catch (err) {
      console.error("Error loading disasters:", err);
      toast.error("Could not fetch disaster records from backend.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDisasters();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // KPIs
  const stats = useMemo(() => {
    const total = disasters.length;
    const active = disasters.filter((d) => (d.status || "").toLowerCase() === "active").length;
    const totalDeaths = disasters.reduce((acc, curr) => {
      const num = parseInt(curr.deathCount, 10);
      return acc + (isNaN(num) ? 0 : num);
    }, 0);
    const locations = new Set(disasters.map((d) => d.location).filter(Boolean)).size;

    return { total, active, totalDeaths, locations };
  }, [disasters]);

  // Type Breakdown for Analytics
  const typeBreakdown = useMemo(() => {
    const counts = {};
    disasters.forEach((d) => {
      const type = d.disasterType || "Other";
      counts[type] = (counts[type] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [disasters]);

  // Filtering & Sorting
  const filteredDisasters = useMemo(() => {
    return disasters
      .filter((d) => {
        const matchesSearch =
          (d.disasterName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (d.location || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (d.disasterType || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (d.description || "").toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType = selectedType === "All" || (d.disasterType || "").toLowerCase() === selectedType.toLowerCase();
        const matchesStatus = selectedStatus === "All" || (d.status || "").toLowerCase() === selectedStatus.toLowerCase();

        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "date-desc") {
          return new Date(b.startDate || 0) - new Date(a.startDate || 0);
        } else if (sortBy === "date-asc") {
          return new Date(a.startDate || 0) - new Date(b.startDate || 0);
        } else if (sortBy === "deaths-desc") {
          return (parseInt(b.deathCount, 10) || 0) - (parseInt(a.deathCount, 10) || 0);
        } else if (sortBy === "deaths-asc") {
          return (parseInt(a.deathCount, 10) || 0) - (parseInt(b.deathCount, 10) || 0);
        } else if (sortBy === "name-asc") {
          return (a.disasterName || "").localeCompare(b.disasterName || "");
        }
        return 0;
      });
  }, [disasters, searchQuery, selectedType, selectedStatus, sortBy]);

  // Paginated records
  const totalPages = Math.ceil(filteredDisasters.length / recordsPerPage) || 1;
  const paginatedDisasters = useMemo(() => {
    const startIndex = (currentPage - 1) * recordsPerPage;
    return filteredDisasters.slice(startIndex, startIndex + recordsPerPage);
  }, [filteredDisasters, currentPage]);

  const handleOpenAddModal = () => {
    setEditingDisaster(null);
    setFormModalOpen(true);
  };

  const handleOpenEditModal = (disaster) => {
    setEditingDisaster(disaster);
    setFormModalOpen(true);
  };

  const handleOpenDetailsModal = (disaster) => {
    setViewingDisaster(disaster);
    setDetailsModalOpen(true);
  };

  const handleOpenDeleteModal = (disaster) => {
    setDeletingDisaster(disaster);
    setDeleteModalOpen(true);
  };

  const getDisasterIcon = (type) => {
    const t = (type || "").toLowerCase();
    if (t.includes("fire")) return <Flame size={15} color="#EF4444" />;
    if (t.includes("flood") || t.includes("tsunami")) return <Waves size={15} color="#06B6D4" />;
    if (t.includes("hurricane") || t.includes("cyclone") || t.includes("storm") || t.includes("tornado")) return <Wind size={15} color="#8B5CF6" />;
    if (t.includes("earthquake")) return <Activity size={15} color="#F59E0B" />;
    return <AlertTriangle size={15} color="#2563EB" />;
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#F4F7FB" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "270px",
          backgroundColor: "#101C35",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          borderRight: "1px solid rgba(255, 255, 255, 0.08)",
          position: "sticky",
          top: 0,
          height: "100vh",
          zIndex: 100,
          transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
        className={sidebarOpen ? "d-flex" : "d-none d-lg-flex"}
      >
        {/* Brand header */}
        <div style={{
          padding: "1.5rem 1.25rem",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: "0.65rem", textDecoration: "none" }}>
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
            <div>
              <div style={{ color: "#FFFFFF", fontSize: "1.25rem", fontWeight: "800", letterSpacing: "-0.02em" }}>
                ResQ<span style={{ color: "#E63946" }}>Sphere</span>
              </div>
              <div style={{ fontSize: "0.65rem", color: "#94A3B8", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Command Center
              </div>
            </div>
          </Link>
          <button
            className="d-lg-none"
            onClick={() => setSidebarOpen(false)}
            style={{ background: "none", border: "none", color: "#94A3B8", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Nav Items */}
        <div style={{ padding: "1.25rem 0.85rem", display: "flex", flexDirection: "column", gap: "0.35rem", flex: 1 }}>
          <div style={{ fontSize: "0.7rem", fontWeight: "700", color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", padding: "0.5rem 0.75rem" }}>
            Operational Modules
          </div>

          <button
            onClick={() => setActiveTab("records")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.65rem 0.85rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: activeTab === "records" ? "#2563EB" : "transparent",
              color: activeTab === "records" ? "#FFFFFF" : "#94A3B8",
              fontWeight: "600",
              fontSize: "0.875rem",
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.15s"
            }}
          >
            <FileText size={18} />
            <span>Disaster Records</span>
            <span style={{
              marginLeft: "auto",
              backgroundColor: activeTab === "records" ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.08)",
              fontSize: "0.7rem",
              padding: "2px 7px",
              borderRadius: "9999px"
            }}>
              {disasters.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.65rem 0.85rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: activeTab === "analytics" ? "#2563EB" : "transparent",
              color: activeTab === "analytics" ? "#FFFFFF" : "#94A3B8",
              fontWeight: "600",
              fontSize: "0.875rem",
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.15s"
            }}
          >
            <BarChart3 size={18} />
            <span>Casualty Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab("alerts")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.65rem 0.85rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: activeTab === "alerts" ? "#2563EB" : "transparent",
              color: activeTab === "alerts" ? "#FFFFFF" : "#94A3B8",
              fontWeight: "600",
              fontSize: "0.875rem",
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.15s"
            }}
          >
            <Bell size={18} />
            <span>Emergency Advisories</span>
            {stats.active > 0 && (
              <span style={{
                marginLeft: "auto",
                backgroundColor: "#E63946",
                color: "#FFFFFF",
                fontSize: "0.7rem",
                fontWeight: "700",
                padding: "2px 6px",
                borderRadius: "9999px"
              }}>
                {stats.active}
              </span>
            )}
          </button>

          <div style={{ fontSize: "0.7rem", fontWeight: "700", color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", padding: "1.25rem 0.75rem 0.5rem" }}>
            External Navigation
          </div>

          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.65rem 0.85rem",
              borderRadius: "8px",
              color: "#94A3B8",
              fontWeight: "600",
              fontSize: "0.875rem",
              textDecoration: "none"
            }}
          >
            <Compass size={18} />
            <span>Public Landing Page</span>
          </Link>
        </div>

        {/* User profile footer */}
        <div style={{
          padding: "1rem 1.25rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          backgroundColor: "#0A1122",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", overflow: "hidden" }}>
            <div style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              backgroundColor: "#1E293B",
              border: "1.5px solid #3B82F6",
              color: "#FFFFFF",
              fontSize: "0.85rem",
              fontWeight: "700",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}>
              {user?.fullName?.charAt(0) || "U"}
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "#FFFFFF", fontSize: "0.85rem", fontWeight: "700", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user?.fullName || "Officer in Command"}
              </div>
              <div style={{ color: "#38BDF8", fontSize: "0.725rem", fontWeight: "600" }}>
                {user?.role || "Authorized Personnel"}
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: "none",
              border: "none",
              color: "#94A3B8",
              cursor: "pointer",
              padding: "0.4rem",
              borderRadius: "6px"
            }}
            title="Sign Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflowX: "hidden" }}>
        {/* Top Header */}
        <header style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E2E8F0",
          padding: "0.85rem 1.75rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 40
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button
              className="d-lg-none"
              onClick={() => setSidebarOpen(true)}
              style={{ background: "none", border: "none", color: "#101C35", cursor: "pointer", padding: "4px" }}
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 style={{ fontSize: "1.25rem", fontWeight: "800", color: "#101C35", margin: 0 }}>
                {activeTab === "records" && "Disaster Incident Records"}
                {activeTab === "analytics" && "Casualty & Impact Analytics"}
                {activeTab === "alerts" && "Active Emergency Advisories"}
              </h1>
              <div style={{ fontSize: "0.75rem", color: "#64748B" }}>
                ResQSphere Operational Grid &bull; Real-time Database
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
            <button
              onClick={fetchDisasters}
              disabled={refreshing}
              style={{
                background: "#F1F5F9",
                border: "1px solid #CBD5E1",
                padding: "0.5rem 0.75rem",
                borderRadius: "8px",
                color: "#475569",
                fontSize: "0.8rem",
                fontWeight: "600",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                cursor: refreshing ? "not-allowed" : "pointer"
              }}
              title="Refresh database"
            >
              <RefreshCw size={14} className={refreshing ? "spin-animation" : ""} />
              <span className="d-none d-sm-inline">{refreshing ? "Syncing..." : "Sync Grid"}</span>
            </button>

            <button
              onClick={handleOpenAddModal}
              style={{
                backgroundColor: "#E63946",
                color: "#FFFFFF",
                border: "none",
                padding: "0.5rem 1.15rem",
                borderRadius: "8px",
                fontSize: "0.85rem",
                fontWeight: "700",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(230, 57, 70, 0.3)"
              }}
            >
              <Plus size={16} />
              <span>Log Disaster</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main style={{ padding: "1.75rem", maxWidth: "1400px", width: "100%", margin: "0 auto", flex: 1 }}>
          {/* Welcome Banner */}
          <div style={{
            background: "linear-gradient(135deg, #101C35 0%, #1A2E56 100%)",
            borderRadius: "16px",
            padding: "1.5rem 1.75rem",
            color: "#FFFFFF",
            marginBottom: "1.75rem",
            boxShadow: "0 4px 20px rgba(16, 28, 53, 0.12)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem"
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
                <span className="badge-status active">
                  <span className="pulse-dot"></span>
                  Telemetry Live
                </span>
                <span style={{ fontSize: "0.8rem", color: "#93C5FD" }}>
                  Active Operator: <strong>{user?.fullName || "Commander"}</strong> ({user?.role || "Responder"})
                </span>
              </div>
              <h2 style={{ fontSize: "1.6rem", fontWeight: "800", margin: 0 }}>
                Disaster Intelligence Command Center
              </h2>
              <p style={{ color: "#94A3B8", fontSize: "0.875rem", margin: "0.35rem 0 0" }}>
                Monitor ongoing natural hazards, update casualty records, and synchronize rescue operations.
              </p>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div style={{
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "10px",
                padding: "0.75rem 1.25rem",
                textAlign: "center"
              }}>
                <div style={{ fontSize: "0.7rem", color: "#94A3B8", textTransform: "uppercase" }}>System Time</div>
                <div style={{ fontSize: "0.95rem", fontWeight: "700", color: "#FFFFFF" }}>
                  {new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                </div>
              </div>
            </div>
          </div>

          {/* Overview Statistic Cards */}
          <div className="row g-3 mb-4">
            {/* Total Disasters */}
            <div className="col-lg-3 col-sm-6">
              <div style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                padding: "1.25rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.03)",
                display: "flex",
                alignItems: "center",
                gap: "1rem"
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(37, 99, 235, 0.1)",
                  color: "#2563EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <Layers size={24} />
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748B", textTransform: "uppercase" }}>
                    Total Disasters
                  </div>
                  <div style={{ fontSize: "1.65rem", fontWeight: "800", color: "#101C35", lineHeight: 1.2 }}>
                    {stats.total}
                  </div>
                  <div style={{ fontSize: "0.725rem", color: "#10B981", fontWeight: "600", marginTop: "2px" }}>
                    Cataloged in database
                  </div>
                </div>
              </div>
            </div>

            {/* Active Disasters */}
            <div className="col-lg-3 col-sm-6">
              <div style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                padding: "1.25rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.03)",
                display: "flex",
                alignItems: "center",
                gap: "1rem"
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(230, 57, 70, 0.1)",
                  color: "#E63946",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <Activity size={24} />
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748B", textTransform: "uppercase" }}>
                    Active Fronts
                  </div>
                  <div style={{ fontSize: "1.65rem", fontWeight: "800", color: "#E63946", lineHeight: 1.2 }}>
                    {stats.active}
                  </div>
                  <div style={{ fontSize: "0.725rem", color: stats.active > 0 ? "#E63946" : "#64748B", fontWeight: "600", marginTop: "2px" }}>
                    {stats.active > 0 ? "Requires Active Triage" : "No active alerts"}
                  </div>
                </div>
              </div>
            </div>

            {/* Total Casualties */}
            <div className="col-lg-3 col-sm-6">
              <div style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                padding: "1.25rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.03)",
                display: "flex",
                alignItems: "center",
                gap: "1rem"
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(245, 158, 11, 0.1)",
                  color: "#D97706",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <Users size={24} />
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748B", textTransform: "uppercase" }}>
                    Total Casualties
                  </div>
                  <div style={{ fontSize: "1.65rem", fontWeight: "800", color: "#101C35", lineHeight: 1.2 }}>
                    {stats.totalDeaths.toLocaleString()}
                  </div>
                  <div style={{ fontSize: "0.725rem", color: "#64748B", fontWeight: "600", marginTop: "2px" }}>
                    Confirmed fatality records
                  </div>
                </div>
              </div>
            </div>

            {/* Affected Regions */}
            <div className="col-lg-3 col-sm-6">
              <div style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                padding: "1.25rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.03)",
                display: "flex",
                alignItems: "center",
                gap: "1rem"
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(16, 185, 129, 0.1)",
                  color: "#059669",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748B", textTransform: "uppercase" }}>
                    Impacted Zones
                  </div>
                  <div style={{ fontSize: "1.65rem", fontWeight: "800", color: "#101C35", lineHeight: 1.2 }}>
                    {stats.locations}
                  </div>
                  <div style={{ fontSize: "0.725rem", color: "#059669", fontWeight: "600", marginTop: "2px" }}>
                    Monitored coordinates
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TAB 1: RECORDS TABLE */}
          {activeTab === "records" && (
            <div style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 12px rgba(16, 28, 53, 0.04)",
              overflow: "hidden"
            }}>
              {/* Table Toolbar */}
              <div style={{
                padding: "1.25rem",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem"
              }}>
                {/* Search */}
                <div style={{ position: "relative", minWidth: "260px", flex: 1, maxWidth: "420px" }}>
                  <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94A3B8" }} />
                  <input
                    type="text"
                    placeholder="Search disasters by name, type, or region..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    style={{
                      width: "100%",
                      padding: "0.55rem 0.85rem 0.55rem 2.25rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.85rem",
                      outline: "none"
                    }}
                  />
                </div>

                {/* Filters */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
                  {/* Type Filter */}
                  <select
                    value={selectedType}
                    onChange={(e) => {
                      setSelectedType(e.target.value);
                      setCurrentPage(1);
                    }}
                    style={{
                      padding: "0.55rem 0.85rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.825rem",
                      backgroundColor: "#FFFFFF",
                      outline: "none",
                      color: "#334155"
                    }}
                  >
                    <option value="All">All Types</option>
                    <option value="Hurricane">Hurricane</option>
                    <option value="Earthquake">Earthquake</option>
                    <option value="Flood">Flood</option>
                    <option value="Wildfire">Wildfire</option>
                    <option value="Cyclone">Cyclone</option>
                  </select>

                  {/* Status Filter */}
                  <select
                    value={selectedStatus}
                    onChange={(e) => {
                      setSelectedStatus(e.target.value);
                      setCurrentPage(1);
                    }}
                    style={{
                      padding: "0.55rem 0.85rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.825rem",
                      backgroundColor: "#FFFFFF",
                      outline: "none",
                      color: "#334155"
                    }}
                  >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Under Investigation">Under Investigation</option>
                    <option value="Completed">Completed</option>
                    <option value="Critical">Critical</option>
                  </select>

                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      padding: "0.55rem 0.85rem",
                      borderRadius: "8px",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.825rem",
                      backgroundColor: "#FFFFFF",
                      outline: "none",
                      color: "#334155"
                    }}
                  >
                    <option value="date-desc">Newest First</option>
                    <option value="date-asc">Oldest First</option>
                    <option value="deaths-desc">Highest Casualties</option>
                    <option value="deaths-asc">Lowest Casualties</option>
                    <option value="name-asc">Alphabetical</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.875rem" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#F8FAFC", borderBottom: "1px solid #E2E8F0", color: "#475569", fontWeight: "700", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                      <th style={{ padding: "0.85rem 1.25rem", width: "60px" }}>ID</th>
                      <th style={{ padding: "0.85rem 1.25rem" }}>Disaster Incident</th>
                      <th style={{ padding: "0.85rem 1.25rem" }}>Type</th>
                      <th style={{ padding: "0.85rem 1.25rem" }}>Location</th>
                      <th style={{ padding: "0.85rem 1.25rem" }}>Timeline</th>
                      <th style={{ padding: "0.85rem 1.25rem" }}>Casualties</th>
                      <th style={{ padding: "0.85rem 1.25rem" }}>Status</th>
                      <th style={{ padding: "0.85rem 1.25rem", textAlign: "right" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="8" style={{ padding: "3rem", textAlign: "center", color: "#64748B" }}>
                          <div className="resq-radar-spinner" style={{ margin: "0 auto 1rem" }}></div>
                          Loading disaster records from ResQSphere database...
                        </td>
                      </tr>
                    ) : paginatedDisasters.length === 0 ? (
                      <tr>
                        <td colSpan="8" style={{ padding: "3.5rem", textAlign: "center", color: "#64748B" }}>
                          <AlertTriangle size={36} color="#94A3B8" style={{ margin: "0 auto 0.75rem" }} />
                          <div style={{ fontWeight: "700", fontSize: "1.1rem", color: "#101C35" }}>
                            No Disaster Incidents Found
                          </div>
                          <p style={{ fontSize: "0.85rem", maxWidth: "400px", margin: "0.35rem auto 1.25rem" }}>
                            No records match the current filter or search criteria. Try resetting filters or log a new incident.
                          </p>
                          <button
                            onClick={handleOpenAddModal}
                            style={{
                              backgroundColor: "#2563EB",
                              color: "#FFFFFF",
                              border: "none",
                              padding: "0.55rem 1.25rem",
                              borderRadius: "8px",
                              fontSize: "0.85rem",
                              fontWeight: "600",
                              cursor: "pointer"
                            }}
                          >
                            + Log First Record
                          </button>
                        </td>
                      </tr>
                    ) : (
                      paginatedDisasters.map((disaster) => (
                        <tr
                          key={disaster.id}
                          style={{
                            borderBottom: "1px solid #F1F5F9",
                            transition: "background-color 0.15s"
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#F8FAFC")}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                        >
                          {/* ID */}
                          <td style={{ padding: "1rem 1.25rem" }}>
                            <span style={{
                              fontFamily: "monospace",
                              backgroundColor: "#F1F5F9",
                              color: "#475569",
                              fontSize: "0.75rem",
                              fontWeight: "700",
                              padding: "2px 6px",
                              borderRadius: "4px"
                            }}>
                              #{disaster.id}
                            </span>
                          </td>

                          {/* Disaster Name */}
                          <td style={{ padding: "1rem 1.25rem" }}>
                            <div style={{ fontWeight: "700", color: "#101C35" }}>
                              {disaster.disasterName}
                            </div>
                            {disaster.description && (
                              <div style={{ fontSize: "0.75rem", color: "#64748B", maxWidth: "280px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                {disaster.description}
                              </div>
                            )}
                          </td>

                          {/* Type */}
                          <td style={{ padding: "1rem 1.25rem" }}>
                            <span className="type-badge">
                              {getDisasterIcon(disaster.disasterType)}
                              {disaster.disasterType || "Disaster"}
                            </span>
                          </td>

                          {/* Location */}
                          <td style={{ padding: "1rem 1.25rem", color: "#334155" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.825rem" }}>
                              <MapPin size={13} color="#64748B" />
                              <span>{disaster.location || "Coordinates Pending"}</span>
                            </div>
                          </td>

                          {/* Timeline */}
                          <td style={{ padding: "1rem 1.25rem", fontSize: "0.8rem", color: "#475569" }}>
                            <div>{disaster.startDate || "N/A"}</div>
                            <div style={{ color: "#94A3B8", fontSize: "0.725rem" }}>
                              to {disaster.endDate || "Ongoing"}
                            </div>
                          </td>

                          {/* Casualties */}
                          <td style={{ padding: "1rem 1.25rem" }}>
                            <span style={{
                              fontWeight: "700",
                              color: parseInt(disaster.deathCount, 10) > 1000 ? "#DC2626" : "#1E293B",
                              fontSize: "0.875rem"
                            }}>
                              {parseInt(disaster.deathCount, 10).toLocaleString() || disaster.deathCount || "0"}
                            </span>
                          </td>

                          {/* Status */}
                          <td style={{ padding: "1rem 1.25rem" }}>
                            <span className={`badge-status ${(disaster.status || "active").toLowerCase().replace(" ", "-")}`}>
                              <span className="pulse-dot"></span>
                              {disaster.status || "Active"}
                            </span>
                          </td>

                          {/* Actions */}
                          <td style={{ padding: "1rem 1.25rem", textAlign: "right" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.35rem" }}>
                              <button
                                onClick={() => handleOpenDetailsModal(disaster)}
                                style={{
                                  background: "#F1F5F9",
                                  border: "none",
                                  color: "#334155",
                                  padding: "0.4rem",
                                  borderRadius: "6px",
                                  cursor: "pointer",
                                  display: "flex",
                                  alignItems: "center"
                                }}
                                title="View Situation Report"
                              >
                                <Eye size={15} />
                              </button>
                              <button
                                onClick={() => handleOpenEditModal(disaster)}
                                style={{
                                  background: "#EFF6FF",
                                  border: "none",
                                  color: "#2563EB",
                                  padding: "0.4rem",
                                  borderRadius: "6px",
                                  cursor: "pointer",
                                  display: "flex",
                                  alignItems: "center"
                                }}
                                title="Edit Record"
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                onClick={() => handleOpenDeleteModal(disaster)}
                                style={{
                                  background: "#FEF2F2",
                                  border: "none",
                                  color: "#DC2626",
                                  padding: "0.4rem",
                                  borderRadius: "6px",
                                  cursor: "pointer",
                                  display: "flex",
                                  alignItems: "center"
                                }}
                                title="Delete Record"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination footer */}
              <div style={{
                padding: "0.85rem 1.25rem",
                borderTop: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#F8FAFC",
                fontSize: "0.8rem",
                color: "#64748B"
              }}>
                <div>
                  Showing {paginatedDisasters.length} of {filteredDisasters.length} disaster records
                </div>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    style={{
                      padding: "0.35rem 0.75rem",
                      borderRadius: "6px",
                      border: "1px solid #CBD5E1",
                      backgroundColor: currentPage === 1 ? "#F1F5F9" : "#FFFFFF",
                      color: currentPage === 1 ? "#94A3B8" : "#334155",
                      cursor: currentPage === 1 ? "not-allowed" : "pointer",
                      fontSize: "0.8rem"
                    }}
                  >
                    Previous
                  </button>
                  <span style={{ fontWeight: "700", color: "#101C35" }}>
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: "0.35rem 0.75rem",
                      borderRadius: "6px",
                      border: "1px solid #CBD5E1",
                      backgroundColor: currentPage === totalPages ? "#F1F5F9" : "#FFFFFF",
                      color: currentPage === totalPages ? "#94A3B8" : "#334155",
                      cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                      fontSize: "0.8rem"
                    }}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS & VISUALIZATIONS */}
          {activeTab === "analytics" && (
            <div className="row g-4">
              <div className="col-lg-6">
                <div style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  border: "1px solid #E2E8F0",
                  padding: "1.5rem",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
                }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#101C35", marginBottom: "0.5rem" }}>
                    Incidents by Hazard Category
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "#64748B", marginBottom: "1.25rem" }}>
                    Distribution of natural disaster types recorded in ResQSphere database.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {typeBreakdown.map(([type, count]) => {
                      const percentage = Math.round((count / (disasters.length || 1)) * 100);
                      return (
                        <div key={type}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "0.3rem" }}>
                            <span style={{ fontWeight: "600", color: "#334155", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                              {getDisasterIcon(type)} {type}
                            </span>
                            <span style={{ color: "#64748B", fontWeight: "700" }}>
                              {count} ({percentage}%)
                            </span>
                          </div>
                          <div style={{ width: "100%", height: "8px", backgroundColor: "#F1F5F9", borderRadius: "9999px", overflow: "hidden" }}>
                            <div style={{
                              width: `${percentage}%`,
                              height: "100%",
                              backgroundColor: type === "Hurricane" ? "#8B5CF6" : type === "Earthquake" ? "#F59E0B" : type === "Flood" ? "#06B6D4" : "#EF4444",
                              borderRadius: "9999px"
                            }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  border: "1px solid #E2E8F0",
                  padding: "1.5rem",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
                }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#101C35", marginBottom: "0.5rem" }}>
                    Top Impacted Zones by Casualty Scale
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "#64748B", marginBottom: "1.25rem" }}>
                    Verified human casualties recorded across major events.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {disasters
                      .slice()
                      .sort((a, b) => (parseInt(b.deathCount, 10) || 0) - (parseInt(a.deathCount, 10) || 0))
                      .slice(0, 5)
                      .map((d, index) => (
                        <div key={d.id} style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0.75rem 1rem",
                          borderRadius: "8px",
                          backgroundColor: "#F8FAFC",
                          border: "1px solid #E2E8F0"
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <span style={{ fontSize: "0.85rem", fontWeight: "800", color: "#94A3B8" }}>
                              #{index + 1}
                            </span>
                            <div>
                              <div style={{ fontWeight: "700", color: "#101C35", fontSize: "0.875rem" }}>
                                {d.disasterName}
                              </div>
                              <div style={{ fontSize: "0.75rem", color: "#64748B" }}>
                                {d.location || "Global Coordinates"}
                              </div>
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: "800", color: "#DC2626", fontSize: "0.95rem" }}>
                              {parseInt(d.deathCount, 10).toLocaleString()}
                            </div>
                            <div style={{ fontSize: "0.7rem", color: "#64748B" }}>Casualties</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EMERGENCY ADVISORIES */}
          {activeTab === "alerts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{
                backgroundColor: "#FEF2F2",
                border: "1px solid #F87171",
                borderRadius: "14px",
                padding: "1.5rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem"
              }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  backgroundColor: "#E63946",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <AlertTriangle size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#991B1B", margin: 0 }}>
                    Active Severe Atmospheric River Bulletin
                  </h4>
                  <p style={{ color: "#7F1D1D", fontSize: "0.875rem", margin: "0.35rem 0 0.75rem" }}>
                    Coastal evacuation corridors activated. First responder mobilization underway across coastal highways.
                  </p>
                  <span className="badge-status critical">
                    <span className="pulse-dot"></span> Critical Priority
                  </span>
                </div>
              </div>

              <div style={{
                backgroundColor: "#FFFBEB",
                border: "1px solid #FCD34D",
                borderRadius: "14px",
                padding: "1.5rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem"
              }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  backgroundColor: "#F59E0B",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <Wind size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#92400E", margin: 0 }}>
                    Hurricane Milton Post-Impact Assessment
                  </h4>
                  <p style={{ color: "#78350F", fontSize: "0.875rem", margin: "0.35rem 0 0.75rem" }}>
                    Damage survey teams conducting secondary infrastructure assessments. Power grid restoration at 84%.
                  </p>
                  <span className="badge-status under-investigation">
                    <span className="pulse-dot"></span> Under Investigation
                  </span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <DisasterFormModal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        onSuccess={fetchDisasters}
        initialData={editingDisaster}
      />

      <DisasterDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        disaster={viewingDisaster}
        onEdit={(d) => handleOpenEditModal(d)}
        onDelete={(d) => handleOpenDeleteModal(d)}
      />

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onSuccess={fetchDisasters}
        disaster={deletingDisaster}
      />
    </div>
  );
};

export default DashboardPage;
