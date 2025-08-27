import React from "react";
import { Home, Calendar, Users, User, Stethoscope } from "lucide-react";

export function AdminDashboard() {
  const stats = [
    { label: "Total Patients", value: "1,234", icon: Home, color: "blue" },
    { label: "Appointments", value: "567", icon: Calendar, color: "green" },
    { label: "Doctors", value: "89", icon: Users, color: "purple" },
    { label: "Occupancy Rate", value: "92%", icon: User, color: "orange" },
  ];

  const activities = [
    {
      icon: Stethoscope,
      color: "blue",
      title: "New patient registration",
      desc: "John Doe registered as new patient",
      time: "2 min ago",
    },
    {
      icon: Calendar,
      color: "green",
      title: "Appointment scheduled",
      desc: "Dr. Smith scheduled an appointment",
      time: "15 min ago",
    },
  ];

  return (
    <div
      style={{
        padding: "32px 8px",
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 32,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <h1
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: "#2563eb",
            letterSpacing: -1,
          }}
        >
          Welcome, Admin!{" "}
          <span role="img" aria-label="heart">
            ❤️
          </span>
        </h1>
        <span style={{ fontSize: 18, color: "#64748b" }}>
          Hospital Management System
        </span>
      </div>

      {/* Stats Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 24,
        }}
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const color = stat.color;
          return (
            <div
              key={i}
              style={{
                background: "white",
                borderRadius: 18,
                boxShadow: "0 2px 12px rgba(37,99,235,0.07)",
                borderTop: `4px solid var(--${color}, #4f8cff)`,
                padding: 24,
                display: "flex",
                alignItems: "center",
                transition: "box-shadow 0.2s, transform 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(37,99,235,0.13)";
                e.currentTarget.style.transform =
                  "translateY(-4px) scale(1.03)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 2px 12px rgba(37,99,235,0.07)";
                e.currentTarget.style.transform = "none";
              }}
            >
              <div
                style={{
                  padding: 14,
                  borderRadius: "50%",
                  background: `var(--${color}-100, #f3f4f6)`,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon
                  style={{
                    width: 28,
                    height: 28,
                    color: `var(--${color}-600, #4f8cff)`,
                  }}
                />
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
                  {stat.value}
                </h2>
                <p style={{ fontSize: 15, color: "#64748b", margin: 0 }}>
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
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
            color: "#2563eb",
            marginBottom: 18,
          }}
        >
          Recent Activity
        </h2>
        <div style={{ borderTop: "1px solid #e5e7eb" }}>
          {activities.map((activity, i) => {
            const Icon = activity.icon;
            const color = activity.color;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 0",
                  borderBottom:
                    i !== activities.length - 1 ? "1px solid #e5e7eb" : "none",
                  borderRadius: 12,
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "#f1f5f9";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: `var(--${color}-100, #f3f4f6)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                    }}
                  >
                    <Icon
                      style={{
                        width: 22,
                        height: 22,
                        color: `var(--${color}-600, #4f8cff)`,
                      }}
                    />
                  </div>
                  <div style={{ marginLeft: 16 }}>
                    <p
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        color: "#1e293b",
                        margin: 0,
                      }}
                    >
                      {activity.title}
                    </p>
                    <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                      {activity.desc}
                    </p>
                  </div>
                </div>
                <span
                  style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}
                >
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
