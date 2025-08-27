import React from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

export default function HomeNavbar() {
  return (
    <nav
      style={{
        width: "100%",
        background: "#2563eb",
        color: "white",
        padding: "18px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: 1200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontWeight: 800,
              fontSize: 24,
              letterSpacing: 1,
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "white",
            }}
          >
            <img
              src="/login-bg.jpg"
              alt="logo"
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                objectFit: "cover",
                boxShadow: "0 2px 8px rgba(37,99,235,0.13)",
              }}
            />
            MEDICARE+
          </span>
        </Link>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#ffe066")}
            onMouseOut={(e) => (e.currentTarget.style.color = "white")}
          >
            Home
          </Link>
          <Link
            to="/about"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#ffe066")}
            onMouseOut={(e) => (e.currentTarget.style.color = "white")}
          >
            About Us
          </Link>
          <Link
            to="/services"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#ffe066")}
            onMouseOut={(e) => (e.currentTarget.style.color = "white")}
          >
            Services
          </Link>
          <Link
            to="/contact"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#ffe066")}
            onMouseOut={(e) => (e.currentTarget.style.color = "white")}
          >
            Contact Us
          </Link>
          <Link
            to="/login"
            style={{
              color: "#2563eb",
              background: "white",
              borderRadius: 8,
              padding: "8px 20px",
              fontWeight: 700,
              textDecoration: "none",
              marginLeft: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 2px 8px rgba(37,99,235,0.13)",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#ffe066";
              e.currentTarget.style.color = "#2563eb";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.color = "#2563eb";
            }}
          >
            <LogIn style={{ width: 18, height: 18 }} /> Login
          </Link>
          <Link
            to="/register"
            style={{
              color: "#2563eb",
              background: "#ffe066",
              borderRadius: 8,
              padding: "8px 20px",
              fontWeight: 700,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 2px 8px rgba(37,99,235,0.13)",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.color = "#2563eb";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "#ffe066";
              e.currentTarget.style.color = "#2563eb";
            }}
          >
            <UserPlus style={{ width: 18, height: 18 }} /> Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
