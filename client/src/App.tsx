import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { LoginForm } from "./components/Auth/LoginForm";
import { Navigation } from "./components/Layout/Navigation";
import { AdminDashboard } from "./components/Dashboard/AdminDashboard";
import { DoctorDashboard } from "./components/Dashboard/DoctorDashboard";
import { PatientDashboard } from "./components/Dashboard/PatientDashboard";
import HomePage from "./pages/HomePage";
import HomeNavbar from "./components/Layout/HomeNavbar";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import { User } from "lucide-react";

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPath, setCurrentPath] = useState("/dashboard");
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    navigate(path);
  };

  // Theme colors based on role
  const roleTheme: Record<string, string> = {
    admin: "from-blue-50 to-indigo-100",
    doctor: "from-green-50 to-emerald-100",
    patient: "from-purple-50 to-pink-100",
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              border: "4px solid #a5b4fc",
              borderTop: "4px solid #2563eb",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
          <p style={{ marginTop: 16, color: "#334155", fontWeight: 500 }}>
            Loading your healthcare portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Landing Pages */}
      <Route
        path="/"
        element={
          <>
            <HomeNavbar />
            <HomePage />
          </>
        }
      />
      <Route
        path="/about"
        element={
          <>
            <HomeNavbar />
            <AboutUs />
          </>
        }
      />
      <Route
        path="/services"
        element={
          <>
            <HomeNavbar />
            <Services />
          </>
        }
      />
      <Route
        path="/contact"
        element={
          <>
            <HomeNavbar />
            <ContactUs />
          </>
        }
      />
      {/* Auth Pages */}
      <Route
        path="/login"
        element={
          <>
            <HomeNavbar />
            <LoginForm />
          </>
        }
      />
      <Route
        path="/register"
        element={
          <>
            <HomeNavbar />
            <LoginForm defaultRegister={true} />
          </>
        }
      />
      {/* Dashboard (Sidebar) */}
      {user && (
        <Route
          path="/dashboard/*"
          element={
            <div
              style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%)",
                display: "flex",
              }}
            >
              <div
                style={{
                  width: 256,
                  minHeight: "100vh",
                  position: "fixed",
                  left: 0,
                  top: 0,
                  zIndex: 40,
                }}
              >
                <Navigation
                  currentPath={currentPath}
                  onNavigate={handleNavigate}
                  user={user}
                />
              </div>
              <div style={{ flex: 1, marginLeft: 256 }}>
                <main style={{ padding: 32, minHeight: "100vh" }}>
                  {/* Dashboard content by role */}
                  {user.role === "admin" && <AdminDashboard />}
                  {user.role === "doctor" && <DoctorDashboard />}
                  {user.role === "patient" && <PatientDashboard />}
                  {/* Add more roles as needed */}
                </main>
              </div>
            </div>
          }
        />
      )}
      {/* Fallback for unknown routes */}
      <Route
        path="*"
        element={
          <>
            <HomeNavbar />
            <HomePage />
          </>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
