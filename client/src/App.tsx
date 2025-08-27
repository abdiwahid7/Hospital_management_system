import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { LoginForm } from "./components/Auth/LoginForm";
import { Navigation } from "./components/Layout/Navigation";
import { AdminDashboard } from "./components/Dashboard/AdminDashboard";
import { DoctorDashboard } from "./components/Dashboard/DoctorDashboard";
import { PatientDashboard } from "./components/Dashboard/PatientDashboard";
import { User } from "lucide-react";

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPath, setCurrentPath] = useState("/dashboard");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    setIsMobileNavOpen(false);
  };

  // Theme colors based on role
  const roleTheme: Record<string, string> = {
    admin: "from-blue-50 to-indigo-100",
    doctor: "from-green-50 to-emerald-100",
    patient: "from-purple-50 to-pink-100",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Loading your healthcare portal...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case "admin":
        return <AdminDashboard />;
      case "doctor":
        return <DoctorDashboard />;
      case "patient":
        return <PatientDashboard />;
      default:
        return (
          <div className="text-center py-16">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to HealthCare+
            </h2>
            <p className="text-gray-600">
              Dashboard for <span className="font-semibold">{user.role}</span>{" "}
              role is coming soon!
            </p>
          </div>
        );
    }
  };

  const renderContent = () => {
    if (currentPath === "/dashboard") {
      return renderDashboard();
    }

    return (
      <div className="text-center py-16">
        <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {currentPath.replace("/", "").replace("-", " ").toUpperCase()}
        </h2>
        <p className="text-gray-600">This section is under development.</p>
      </div>
    );
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${
        roleTheme[user.role] || "from-gray-50 to-blue-50"
      }`}
    >
      <div style={{ display: "flex" }}>
        {/* Sidebar Navigation - always visible */}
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
        {/* Main Content */}
        <div style={{ flex: 1, marginLeft: 256 }}>
          <main style={{ padding: 32, minHeight: "100vh" }}>
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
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
