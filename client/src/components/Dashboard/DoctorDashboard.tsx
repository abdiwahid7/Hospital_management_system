import React from "react";
import { Calendar, User, Stethoscope } from "lucide-react";

export function DoctorDashboard() {
  const stats = [
    {
      label: "Today's Appointments",
      value: "12",
      icon: Calendar,
      color: "#4f8cff",
      bg: "#eaf1ff",
    },
    {
      label: "Patients Seen",
      value: "8",
      icon: User,
      color: "#34d399",
      bg: "#e6f9f2",
    },
    {
      label: "On Duty",
      value: "Yes",
      icon: Stethoscope,
      color: "#a78bfa",
      bg: "#f3f0ff",
    },
  ];

  const activities = [
    {
      icon: Calendar,
      color: "#4f8cff",
      bg: "#eaf1ff",
      title: "Appointment completed",
      desc: "Consulted with Jane Doe",
      time: "10 min ago",
    },
    {
      icon: User,
      color: "#34d399",
      bg: "#e6f9f2",
      title: "Patient check-in",
      desc: "Mark Lee checked in",
      time: "30 min ago",
    },
  ];

  return (
    <div
      style={{
        padding: "40px 16px",
        maxWidth: 1000,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 40,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: "#4f8cff",
            letterSpacing: -1,
          }}
        >
          Welcome, Doctor!{" "}
          <span role="img" aria-label="stethoscope">
            🩺
          </span>
        </h1>
        <span style={{ fontSize: 20, color: "#64748b" }}>
          Caring for our patients with love and expertise
        </span>
      </div>

      {/* Stats Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 32,
        }}
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              style={{
                borderRadius: 22,
                boxShadow: "0 2px 12px rgba(52,211,153,0.07)",
                background: "white",
                padding: 32,
                display: "flex",
                alignItems: "center",
                gap: 18,
                borderTop: `4px solid ${stat.color}`,
              }}
            >
              <div
                style={{
                  padding: 18,
                  borderRadius: "50%",
                  background: stat.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon style={{ width: 32, height: 32, color: stat.color }} />
              </div>
              <div>
                <h2
                  style={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: stat.color,
                    margin: 0,
                  }}
                >
                  {stat.value}
                </h2>
                <p
                  style={{
                    fontSize: 17,
                    color: "#64748b",
                    fontWeight: 500,
                    margin: 0,
                  }}
                >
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
          borderRadius: 22,
          boxShadow: "0 2px 12px rgba(52,211,153,0.07)",
          padding: 32,
        }}
      >
        <h2
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: "#4f8cff",
            marginBottom: 24,
          }}
        >
          Recent Activity
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {activities.map((activity, i) => {
            const Icon = activity.icon;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: 18,
                  borderRadius: 14,
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "#f0f9ff";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: activity.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  }}
                >
                  <Icon
                    style={{ width: 28, height: 28, color: activity.color }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: activity.color,
                      margin: 0,
                    }}
                  >
                    {activity.title}
                  </p>
                  <p style={{ fontSize: 15, color: "#64748b", margin: 0 }}>
                    {activity.desc}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: 13,
                    color: "#94a3b8",
                    fontWeight: 500,
                    minWidth: 60,
                  }}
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
