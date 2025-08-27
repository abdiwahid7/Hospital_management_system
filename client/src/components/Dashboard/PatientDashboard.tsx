import React from "react";
import {
  Calendar,
  CheckCircle,
  FileText,
  User,
  Plus,
  File,
} from "lucide-react";

export function PatientDashboard() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%)",
        padding: 32,
        display: "flex",
        flexDirection: "column",
        gap: 32,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <h1
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: "#1e293b",
            letterSpacing: -1,
          }}
        >
          Patient Dashboard
        </h1>
      </div>

      {/* Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 28,
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: 18,
            boxShadow: "0 2px 12px rgba(37,99,235,0.07)",
            padding: 28,
            display: "flex",
            alignItems: "center",
            transition: "box-shadow 0.2s, transform 0.2s",
          }}
        >
          <div
            style={{
              padding: 14,
              background: "#dbeafe",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Calendar style={{ width: 28, height: 28, color: "#2563eb" }} />
          </div>
          <div style={{ marginLeft: 16 }}>
            <h2
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#1e293b",
                margin: 0,
              }}
            >
              3
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", margin: 0 }}>
              Upcoming Appointments
            </p>
          </div>
        </div>
        <div
          style={{
            background: "white",
            borderRadius: 18,
            boxShadow: "0 2px 12px rgba(16,185,129,0.07)",
            padding: 28,
            display: "flex",
            alignItems: "center",
            transition: "box-shadow 0.2s, transform 0.2s",
          }}
        >
          <div
            style={{
              padding: 14,
              background: "#bbf7d0",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CheckCircle style={{ width: 28, height: 28, color: "#22c55e" }} />
          </div>
          <div style={{ marginLeft: 16 }}>
            <h2
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#1e293b",
                margin: 0,
              }}
            >
              12
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", margin: 0 }}>
              Completed Visits
            </p>
          </div>
        </div>
        <div
          style={{
            background: "white",
            borderRadius: 18,
            boxShadow: "0 2px 12px rgba(139,92,246,0.07)",
            padding: 28,
            display: "flex",
            alignItems: "center",
            transition: "box-shadow 0.2s, transform 0.2s",
          }}
        >
          <div
            style={{
              padding: 14,
              background: "#ddd6fe",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FileText style={{ width: 28, height: 28, color: "#8b5cf6" }} />
          </div>
          <div style={{ marginLeft: 16 }}>
            <h2
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#1e293b",
                margin: 0,
              }}
            >
              5
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", margin: 0 }}>
              Active Prescriptions
            </p>
          </div>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div
        style={{
          background: "white",
          borderRadius: 18,
          boxShadow: "0 2px 12px rgba(37,99,235,0.07)",
          padding: 28,
        }}
      >
        <h2
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: "#1e293b",
            marginBottom: 24,
          }}
        >
          Upcoming Appointments
        </h2>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 0",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  background: "#dbeafe",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User style={{ width: 20, height: 20, color: "#2563eb" }} />
              </div>
              <div style={{ marginLeft: 16 }}>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Dr. Sarah Johnson
                </p>
                <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                  Cardiology Consultation
                </p>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#1e293b",
                  margin: 0,
                }}
              >
                Tomorrow, 10:00 AM
              </p>
              <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                Room 201
              </p>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  background: "#bbf7d0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User style={{ width: 20, height: 20, color: "#22c55e" }} />
              </div>
              <div style={{ marginLeft: 16 }}>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Dr. Mike Chen
                </p>
                <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                  Routine Checkup
                </p>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#1e293b",
                  margin: 0,
                }}
              >
                June 15, 2:30 PM
              </p>
              <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                Room 105
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Prescriptions + Quick Actions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 28,
        }}
      >
        {/* Prescriptions */}
        <div
          style={{
            background: "white",
            borderRadius: 18,
            boxShadow: "0 2px 12px rgba(16,185,129,0.07)",
            padding: 28,
          }}
        >
          <h2
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#1e293b",
              marginBottom: 24,
            }}
          >
            Recent Prescriptions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Metformin 500mg
                </p>
                <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                  Take 1 tablet twice daily
                </p>
              </div>
              <span
                style={{
                  fontSize: 13,
                  background: "#bbf7d0",
                  color: "#15803d",
                  padding: "4px 14px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                Active
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Lisinopril 10mg
                </p>
                <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                  Take 1 tablet daily
                </p>
              </div>
              <span
                style={{
                  fontSize: 13,
                  background: "#bbf7d0",
                  color: "#15803d",
                  padding: "4px 14px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                Active
              </span>
            </div>
          </div>
        </div>
        {/* Quick Actions */}
        <div
          style={{
            background: "white",
            borderRadius: 18,
            boxShadow: "0 2px 12px rgba(59,130,246,0.07)",
            padding: 28,
          }}
        >
          <h2
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#1e293b",
              marginBottom: 24,
            }}
          >
            Quick Actions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <button
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
                background: "#dbeafe",
                color: "#2563eb",
                fontWeight: 600,
                borderRadius: 10,
                fontSize: 16,
                border: "none",
                cursor: "pointer",
                transition: "background 0.2s, transform 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "#bfdbfe";
                e.currentTarget.style.transform = "scale(1.04)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "#dbeafe";
                e.currentTarget.style.transform = "none";
              }}
            >
              <Plus style={{ width: 20, height: 20, marginRight: 8 }} />
              Book Appointment
            </button>
            <button
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
                background: "#bbf7d0",
                color: "#15803d",
                fontWeight: 600,
                borderRadius: 10,
                fontSize: 16,
                border: "none",
                cursor: "pointer",
                transition: "background 0.2s, transform 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "#86efac";
                e.currentTarget.style.transform = "scale(1.04)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "#bbf7d0";
                e.currentTarget.style.transform = "none";
              }}
            >
              <File style={{ width: 20, height: 20, marginRight: 8 }} />
              View Medical Records
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
