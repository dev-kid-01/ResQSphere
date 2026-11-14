import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldAlert,
  Activity,
  AlertTriangle,
  Radio,
  Users,
  Compass,
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  BellRing,
  HeartHandshake,
  BarChart3,
  Flame,
  Waves,
  Wind
} from "lucide-react";
import Navbar from "../components/Navbar";
import FooterComponent from "../components/FooterComponent";
import { getDisasters } from "../services/DisasterService";
import { useAuth } from "../context/AuthContext";

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const [stats, setStats] = useState({
    totalDisasters: 6,
    activeDisasters: 1,
    totalCasualties: 72145,
    criticalRegions: 5,
  });
  const [recentDisasters, setRecentDisasters] = useState([]);

  useEffect(() => {
    getDisasters()
      .then((res) => {
        const data = res.data || [];
        setRecentDisasters(data.slice(0, 3));
        const activeCount = data.filter((d) => d.status === "Active").length;
        const totalDeaths = data.reduce((acc, curr) => {
          const num = parseInt(curr.deathCount, 10);
          return acc + (isNaN(num) ? 0 : num);
        }, 0);
        const uniqueLocations = new Set(data.map((d) => d.location).filter(Boolean)).size;

        setStats({
          totalDisasters: data.length,
          activeDisasters: activeCount,
          totalCasualties: totalDeaths,
          criticalRegions: uniqueLocations || 5,
        });
      })
      .catch((err) => {
        console.warn("Could not fetch real-time stats for landing page:", err);
      });
  }, []);

  const features = [
    {
      icon: <Activity size={26} color="#38BDF8" />,
      title: "1. Real-Time Disaster Monitoring",
      description: "Continuous telemetry and incident surveillance across seismic, meteorological, and hydrological crisis vectors.",
    },
    {
      icon: <Radio size={26} color="#E63946" />,
      title: "2. Rapid Emergency Response",
      description: "Direct mobilization channels for first responders, civil defense units, and medical trauma teams worldwide.",
    },
    {
      icon: <BarChart3 size={26} color="#2563EB" />,
      title: "3. Disaster Records Management",
      description: "Enterprise-grade database tracking historical disaster timelines, incident classifications, and operational audits.",
    },
    {
      icon: <Users size={26} color="#F59E0B" />,
      title: "4. Casualty & Survivor Tracking",
      description: "Precise casualty estimation, survivor logistics, and displacement censuses updated in near real-time.",
    },
    {
      icon: <HeartHandshake size={26} color="#10B981" />,
      title: "5. Multi-Agency Rescue Coordination",
      description: "Synchronized field deployment between state agencies, NGOs, and voluntary humanitarian rescue brigades.",
    },
    {
      icon: <BellRing size={26} color="#EC4899" />,
      title: "6. Broadcast Emergency Alerts",
      description: "Early warning sirens, evacuation corridors, and targeted civil bulletins dispatched via encrypted pipelines.",
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Incident Detection & Ingestion",
      desc: "Sensors and field dispatch log real-time seismic, storm, or flood coordinates directly into the ResQSphere grid.",
    },
    {
      step: "02",
      title: "Automated Impact Triage",
      desc: "Severity evaluation categorizes casualties, infrastructure vulnerability, and geographic hazard radius.",
    },
    {
      step: "03",
      title: "Resource Dispatch & Rescue",
      desc: "Emergency teams receive live deployment coordinates, route clearances, and medical evacuation manifests.",
    },
    {
      step: "04",
      title: "Historical Audit & Recovery",
      desc: "Post-event casualty logs and damage statistics are safely cataloged for state review and future mitigation.",
    },
  ];

  return (
    <div style={{ backgroundColor: "#F4F7FB", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      {/* Emergency Active Alert Ribbon */}
      <div style={{
        backgroundColor: "#E63946",
        color: "#FFFFFF",
        padding: "0.55rem 1rem",
        fontSize: "0.825rem",
        fontWeight: "600",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        letterSpacing: "0.02em"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <span style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: "#FFFFFF",
            animation: "pulseGlow 1.2s infinite"
          }} />
          <strong>LIVE ADVISORY:</strong>
        </div>
        <span>
          ResQSphere Grid is actively monitoring {stats.activeDisasters} ongoing disaster front(s) across critical global zones.
        </span>
        <Link to={isAuthenticated ? "/dashboard" : "/login"} style={{ textDecoration: "underline", color: "#FFFFFF", marginLeft: "0.5rem" }}>
          View Live Feed &rarr;
        </Link>
      </div>

      {/* Hero Section */}
      <section style={{
        position: "relative",
        background: "linear-gradient(175deg, #101C35 0%, #0B1325 60%, #152244 100%)",
        color: "#FFFFFF",
        padding: "5.5rem 1.5rem 6.5rem",
        overflow: "hidden"
      }}>
        {/* Subtle grid pattern & glow overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(37, 99, 235, 0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(230, 57, 70, 0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none"
        }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              {/* Badge */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "rgba(37, 99, 235, 0.15)",
                border: "1px solid rgba(59, 130, 246, 0.4)",
                padding: "0.4rem 0.85rem",
                borderRadius: "9999px",
                fontSize: "0.8rem",
                fontWeight: "600",
                color: "#93C5FD",
                marginBottom: "1.5rem"
              }}>
                <ShieldAlert size={16} color="#38BDF8" />
                <span>Unified Disaster Intelligence & Humanitarian Coordination</span>
              </div>

              <h1 style={{
                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                fontWeight: "800",
                lineHeight: "1.15",
                letterSpacing: "-0.03em",
                marginBottom: "1.35rem"
              }}>
                Coordinate Emergency Action. <br />
                <span style={{
                  background: "linear-gradient(90deg, #FFFFFF 0%, #93C5FD 50%, #E63946 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  Mitigate Disasters. Save Lives.
                </span>
              </h1>

              <p style={{
                fontSize: "1.125rem",
                color: "#94A3B8",
                lineHeight: "1.7",
                marginBottom: "2.25rem",
                maxWidth: "600px"
              }}>
                ResQSphere is a mission-critical emergency response and disaster records platform engineered for rapid situational awareness, casualty tracking, and multi-agency rescue mobilization.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
                <Link
                  to={isAuthenticated ? "/dashboard" : "/register"}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    backgroundColor: "#E63946",
                    color: "#FFFFFF",
                    padding: "0.85rem 1.85rem",
                    borderRadius: "10px",
                    fontSize: "1rem",
                    fontWeight: "700",
                    textDecoration: "none",
                    boxShadow: "0 8px 24px rgba(230, 57, 70, 0.4)",
                    transition: "transform 0.2s, background-color 0.2s"
                  }}
                >
                  {isAuthenticated ? "Open Command Center" : "Get Started Free"}
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="#features"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    color: "#FFFFFF",
                    padding: "0.85rem 1.6rem",
                    borderRadius: "10px",
                    fontSize: "1rem",
                    fontWeight: "600",
                    textDecoration: "none",
                    transition: "background-color 0.2s"
                  }}
                >
                  Explore Capabilities
                </a>
              </div>

              {/* Trust Indicators */}
              <div style={{ marginTop: "2.5rem", display: "flex", alignItems: "center", gap: "1.5rem", color: "#64748B", fontSize: "0.85rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <CheckCircle2 size={16} color="#10B981" /> ISO 22301 Aligned
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <CheckCircle2 size={16} color="#10B981" /> Encrypted Protocol
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <CheckCircle2 size={16} color="#10B981" /> Real-Time Telemetry
                </div>
              </div>
            </div>

            {/* Hero Interactive Card / Telemetry Visual */}
            <div className="col-lg-5">
              <div style={{
                backgroundColor: "rgba(22, 36, 68, 0.75)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(59, 130, 246, 0.3)",
                borderRadius: "20px",
                padding: "1.85rem",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem", borderBottom: "1px solid rgba(255, 255, 255, 0.08)", paddingBottom: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#10B981", boxShadow: "0 0 10px #10B981" }} />
                    <span style={{ fontSize: "0.85rem", fontWeight: "700", letterSpacing: "0.05em", color: "#E2E8F0" }}>
                      RESQSPHERE LIVE TELEMETRY
                    </span>
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "#94A3B8" }}>
                    Active Sync: Operational
                  </span>
                </div>

                {/* Quick Cards inside widget */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div style={{ backgroundColor: "rgba(10, 17, 34, 0.6)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.05)" }}>
                    <span style={{ fontSize: "0.75rem", color: "#94A3B8", fontWeight: "500" }}>Total Monitored</span>
                    <div style={{ fontSize: "1.75rem", fontWeight: "800", color: "#FFFFFF", marginTop: "0.25rem" }}>
                      {stats.totalDisasters}
                    </div>
                  </div>
                  <div style={{ backgroundColor: "rgba(10, 17, 34, 0.6)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(230, 57, 70, 0.25)" }}>
                    <span style={{ fontSize: "0.75rem", color: "#F87171", fontWeight: "500" }}>Active Fronts</span>
                    <div style={{ fontSize: "1.75rem", fontWeight: "800", color: "#EF4444", marginTop: "0.25rem" }}>
                      {stats.activeDisasters}
                    </div>
                  </div>
                </div>

                {/* Feed item preview */}
                <div style={{ fontSize: "0.8rem", color: "#94A3B8", fontWeight: "600", marginBottom: "0.75rem" }}>
                  LATEST CRITICAL RECORDS
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {recentDisasters.length > 0 ? (
                    recentDisasters.map((d) => (
                      <div
                        key={d.id}
                        style={{
                          backgroundColor: "rgba(16, 28, 53, 0.8)",
                          border: "1px solid rgba(255, 255, 255, 0.07)",
                          borderRadius: "10px",
                          padding: "0.75rem 1rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between"
                        }}
                      >
                        <div>
                          <div style={{ color: "#FFFFFF", fontWeight: "600", fontSize: "0.85rem" }}>
                            {d.disasterName}
                          </div>
                          <div style={{ color: "#94A3B8", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                            <MapPin size={12} color="#38BDF8" /> {d.location || "Global Coordinates"}
                          </div>
                        </div>
                        <span className={`badge-status ${(d.status || "active").toLowerCase().replace(" ", "-")}`}>
                          <span className="pulse-dot"></span>
                          {d.status || "Active"}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div style={{ color: "#64748B", fontSize: "0.85rem" }}>Loading latest telemetry...</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Application Statistics Strip */}
      <section id="analytics" style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #E2E8F0", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="row g-4 text-center">
            <div className="col-md-3 col-6">
              <div style={{ fontSize: "2.75rem", fontWeight: "800", color: "#101C35", letterSpacing: "-0.03em" }}>
                {stats.totalDisasters}
              </div>
              <div style={{ color: "#64748B", fontWeight: "600", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                Documented Disasters
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div style={{ fontSize: "2.75rem", fontWeight: "800", color: "#E63946", letterSpacing: "-0.03em" }}>
                {stats.activeDisasters}
              </div>
              <div style={{ color: "#64748B", fontWeight: "600", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                Active Crisis Zones
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div style={{ fontSize: "2.75rem", fontWeight: "800", color: "#2563EB", letterSpacing: "-0.03em" }}>
                {stats.totalCasualties.toLocaleString()}
              </div>
              <div style={{ color: "#64748B", fontWeight: "600", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                Casualties Cataloged
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div style={{ fontSize: "2.75rem", fontWeight: "800", color: "#059669", letterSpacing: "-0.03em" }}>
                {stats.criticalRegions}
              </div>
              <div style={{ color: "#64748B", fontWeight: "600", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                Monitored Territories
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" style={{ padding: "5rem 1.5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-block",
            fontSize: "0.8rem",
            fontWeight: "700",
            color: "#2563EB",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "0.5rem"
          }}>
            Integrated Platform Modules
          </div>
          <h2 style={{ fontSize: "2.35rem", fontWeight: "800", color: "#101C35", letterSpacing: "-0.02em" }}>
            Comprehensive Crisis Management Ecosystem
          </h2>
          <p style={{ color: "#64748B", maxWidth: "650px", margin: "0.75rem auto 0", fontSize: "1rem" }}>
            ResQSphere unifies disaster surveillance, response logistics, and casualty tracking into a singular high-reliability command workspace.
          </p>
        </div>

        <div className="row g-4">
          {features.map((f, idx) => (
            <div key={idx} className="col-lg-4 col-md-6">
              <div style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "14px",
                padding: "2rem",
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 8px rgba(16, 28, 53, 0.04)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
                cursor: "pointer"
              }}>
                <div style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "12px",
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem"
                }}>
                  {f.icon}
                </div>
                <h4 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#101C35", marginBottom: "0.65rem" }}>
                  {f.title}
                </h4>
                <p style={{ fontSize: "0.9rem", color: "#64748B", lineHeight: "1.6", marginTop: "auto" }}>
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={{ backgroundColor: "#101C35", color: "#FFFFFF", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{ color: "#38BDF8", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Operational Protocol
            </span>
            <h2 style={{ fontSize: "2.35rem", fontWeight: "800", marginTop: "0.5rem" }}>
              How ResQSphere Powers Emergency Action
            </h2>
          </div>

          <div className="row g-4">
            {workflowSteps.map((ws, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <div style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "1.75rem",
                  height: "100%",
                  position: "relative"
                }}>
                  <div style={{
                    fontSize: "2rem",
                    fontWeight: "900",
                    color: "rgba(37, 99, 235, 0.4)",
                    marginBottom: "0.75rem",
                    fontFamily: "monospace"
                  }}>
                    {ws.step}
                  </div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#FFFFFF", marginBottom: "0.5rem" }}>
                    {ws.title}
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "#94A3B8", lineHeight: "1.6" }}>
                    {ws.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: "5rem 1.5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span style={{ color: "#E63946", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              About ResQSphere
            </span>
            <h2 style={{ fontSize: "2.35rem", fontWeight: "800", color: "#101C35", marginTop: "0.5rem", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
              Born to Bridge the Information Void in Disaster Response
            </h2>
            <p style={{ color: "#475569", lineHeight: "1.7", fontSize: "1rem", marginBottom: "1rem" }}>
              In critical disaster scenarios, delay in information dissemination and fragmented records cost human lives. ResQSphere was conceptualized to provide emergency teams with an authoritative, unified record system.
            </p>
            <p style={{ color: "#475569", lineHeight: "1.7", fontSize: "1rem", marginBottom: "1.75rem" }}>
              Whether assessing the wake of high-category hurricanes, managing seismic aftershocks, or coordinating flood rescue manifests, our platform delivers clarity under pressure.
            </p>

            <div style={{ display: "flex", gap: "2rem" }}>
              <div>
                <div style={{ fontSize: "1.85rem", fontWeight: "800", color: "#101C35" }}>100%</div>
                <div style={{ fontSize: "0.85rem", color: "#64748B", fontWeight: "600" }}>Data Integrity</div>
              </div>
              <div style={{ borderLeft: "1px solid #CBD5E1", paddingLeft: "2rem" }}>
                <div style={{ fontSize: "1.85rem", fontWeight: "800", color: "#E63946" }}>&lt; 50ms</div>
                <div style={{ fontSize: "0.85rem", color: "#64748B", fontWeight: "600" }}>Command Latency</div>
              </div>
              <div style={{ borderLeft: "1px solid #CBD5E1", paddingLeft: "2rem" }}>
                <div style={{ fontSize: "1.85rem", fontWeight: "800", color: "#2563EB" }}>24 / 7</div>
                <div style={{ fontSize: "0.85rem", color: "#64748B", fontWeight: "600" }}>Active Ops Grid</div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div style={{
              background: "linear-gradient(135deg, #101C35 0%, #1E3A8A 100%)",
              borderRadius: "20px",
              padding: "2.5rem",
              color: "#FFFFFF",
              boxShadow: "0 20px 40px -10px rgba(16, 28, 53, 0.3)"
            }}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
                Ready to Deploy ResQSphere in Your Jurisdiction?
              </h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "1.75rem" }}>
                Join hundreds of public safety officers, emergency coordinators, and civil protection personnel already managing crisis events with ResQSphere.
              </p>
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backgroundColor: "#E63946",
                  color: "#FFFFFF",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "8px",
                  fontWeight: "700",
                  textDecoration: "none"
                }}
              >
                Access ResQSphere Dashboard &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FooterComponent />
    </div>
  );
};

export default LandingPage;
