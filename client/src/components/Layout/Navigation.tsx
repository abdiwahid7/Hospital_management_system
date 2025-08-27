import React from "react";
import {
  Home,
  Calendar,
  Users,
  User,
  Settings,
  LogOut,
  Heart,
  Stethoscope,
  Shield,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

interface NavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  user: any;
}

const navigationItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: Home,
    roles: ["admin", "doctor", "patient"],
  },
  {
    name: "Appointments",
    path: "/appointments",
    icon: Calendar,
    roles: ["admin", "doctor", "patient"],
  },
  {
    name: "Patients",
    path: "/patients",
    icon: Users,
    roles: ["admin", "doctor"],
  },
  {
    name: "Profile",
    path: "/profile",
    icon: User,
    roles: ["admin", "doctor", "patient"],
  },
  { name: "Settings", path: "/settings", icon: Settings, roles: ["admin"] },
];

const roleColors = {
  admin: { bg: "bg-purple-100", text: "text-purple-600", icon: Shield },
  doctor: { bg: "bg-blue-100", text: "text-blue-600", icon: Stethoscope },
  nurse: { bg: "bg-green-100", text: "text-green-600", icon: Heart },
  patient: { bg: "bg-orange-100", text: "text-orange-600", icon: User },
  reception: { bg: "bg-pink-100", text: "text-pink-600", icon: User },
  cashier: { bg: "bg-yellow-100", text: "text-yellow-600", icon: User },
  chemist: { bg: "bg-indigo-100", text: "text-indigo-600", icon: User },
};

export function Navigation({ currentPath, onNavigate, user }: NavigationProps) {
  const { logout } = useAuth();

  const filteredItems = navigationItems.filter(
    (item) => user?.role && item.roles.includes(user.role)
  );

  const getRoleConfig = (role: string) => {
    return (
      roleColors[role as keyof typeof roleColors] || {
        bg: "bg-gray-100",
        text: "text-gray-600",
        icon: User,
      }
    );
  };

  return (
    <nav
      style={{
        height: "100%",
        background: "linear-gradient(to bottom, #fff 0%, #f3f4f6 100%)",
        borderRight: "1px solid #e5e7eb",
        padding: "32px 16px",
        boxShadow: "0 4px 32px rgba(37,99,235,0.07)",
        borderRadius: "0 24px 24px 0",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Brand Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div
            style={{
              width: 64,
              height: 64,
              background: "linear-gradient(to right, #2563eb, #8b5cf6)",
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px auto",
              boxShadow: "0 2px 12px rgba(37,99,235,0.13)",
              animation: "pulse 2s infinite",
            }}
          >
            <Heart style={{ width: 32, height: 32, color: "white" }} />
          </div>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#1e293b",
              letterSpacing: 1,
              margin: 0,
            }}
          >
            HealthCare+
          </h2>
          <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>
            Management System
          </p>
        </div>
        {/* Navigation Items */}
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => onNavigate(item.path)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    padding: "12px 18px",
                    fontSize: 16,
                    fontWeight: 600,
                    borderRadius: 14,
                    background: isActive
                      ? "linear-gradient(to right, #2563eb, #8b5cf6)"
                      : "transparent",
                    color: isActive ? "white" : "#334155",
                    boxShadow: isActive
                      ? "0 2px 8px rgba(37,99,235,0.13)"
                      : "none",
                    transform: isActive ? "scale(1.04)" : "none",
                    transition: "all 0.2s",
                    marginBottom: 0,
                    marginTop: 0,
                    cursor: "pointer",
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background =
                        "linear-gradient(to right, #dbeafe, #ede9fe)";
                      e.currentTarget.style.color = "#2563eb";
                      e.currentTarget.style.boxShadow =
                        "0 2px 8px rgba(37,99,235,0.10)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#334155";
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}
                >
                  <Icon style={{ marginRight: 12, width: 20, height: 20 }} />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
        {/* User Profile Card */}
        {user && (
          <div
            style={{
              margin: "24px 0",
              padding: 16,
              background: "white",
              borderRadius: 18,
              boxShadow: "0 2px 12px rgba(37,99,235,0.07)",
              border: "1px solid #f1f5f9",
              transition: "box-shadow 0.2s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  background:
                    getRoleConfig(user.role)
                      .bg.replace("bg-", "")
                      .replace("-100", "") || "#f3f4f6",
                }}
              >
                {React.createElement(getRoleConfig(user.role).icon, {
                  style: {
                    width: 24,
                    height: 24,
                    color:
                      getRoleConfig(user.role)
                        .text.replace("text-", "")
                        .replace("-600", "") || "#2563eb",
                  },
                })}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#1e293b",
                    margin: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {user.fullName}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    textTransform: "capitalize",
                    padding: "2px 8px",
                    borderRadius: 8,
                    display: "inline-block",
                    marginTop: 4,
                    background: "#f3f4f6",
                    color: "#64748b",
                  }}
                >
                  {user.role}
                </p>
              </div>
            </div>
          </div>
        )}
        {/* Sign Out Button */}
        {user && (
          <button
            onClick={logout}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "12px 0",
              fontSize: 16,
              fontWeight: 700,
              color: "#dc2626",
              background: "#fef2f2",
              borderRadius: 14,
              border: "none",
              marginTop: 0,
              marginBottom: 0,
              cursor: "pointer",
              boxShadow: "0 1px 4px rgba(220,38,38,0.04)",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#fee2e2";
              e.currentTarget.style.color = "#b91c1c";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "#fef2f2";
              e.currentTarget.style.color = "#dc2626";
            }}
          >
            <LogOut style={{ marginRight: 12, width: 20, height: 20 }} />
            Sign Out
          </button>
        )}
      </div>
    </nav>
  );
}
