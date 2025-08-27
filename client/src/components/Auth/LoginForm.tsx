import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  Activity,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Shield,
  Stethoscope,
  Users,
  Heart,
} from "lucide-react";

interface LoginFormProps {
  defaultRegister?: boolean;
}

export function LoginForm({ defaultRegister = false }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(defaultRegister);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  // Redirect to dashboard after login, based on role
  useEffect(() => {
    if (user) {
      let dashboardPath = "/dashboard";
      if (user.role === "admin") dashboardPath = "/dashboard";
      else if (user.role === "doctor") dashboardPath = "/dashboard";
      else if (user.role === "patient") dashboardPath = "/dashboard";
      // Add more roles as needed, or customize path
      navigate(dashboardPath, { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isRegistering) {
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          setLoading(false);
          return;
        }
        await register({ email, password, fullName });
        setError("Registration successful! You can now login.");
      } else {
        await login(email, password);
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError("");
    setEmail("");
    setPassword("");
    setFullName("");
    setConfirmPassword("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f6fa",
      }}
    >
      <div
        style={{
          width: "900px",
          maxWidth: "98vw",
          minHeight: "600px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
          display: "flex",
          overflow: "hidden",
        }}
      >
        {/* Left image/branding */}
        <div
          style={{
            flex: 1.1,
            backgroundImage: `url('/login-bg.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "flex-start",
            padding: "48px 36px",
            minWidth: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(37,99,235,0.45)",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              color: "white",
              maxWidth: 340,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 24,
              }}
            >
              <Heart
                style={{
                  width: 44,
                  height: 44,
                  color: "white",
                  filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.15))",
                }}
              />
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: 1,
                  textShadow: "0 2px 8px rgba(0,0,0,0.15)",
                }}
              >
                MEDICARE+
              </span>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
              Empowering Healthcare, One Click at a Time.
            </h2>
            <p style={{ fontSize: 16, fontWeight: 500, marginBottom: 8 }}>
              Your Health, Your Records, Your Control.
            </p>
            <p style={{ color: "#dbeafe", fontSize: 14 }}>
              Secure healthcare platform • HIPAA compliant • 24/7 support
            </p>
          </div>
        </div>
        {/* Right form */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "white",
            minWidth: 0,
            padding: "48px 32px",
          }}
        >
          <div style={{ width: "100%", maxWidth: 340 }}>
            <h2
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "#1e293b",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              {isRegistering ? "Register" : "Login"}
            </h2>
            <p
              style={{
                color: "#64748b",
                marginBottom: 24,
                textAlign: "center",
              }}
            >
              {isRegistering
                ? "Create your account to get started."
                : "Sign in to your account."}
            </p>
            <div>
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 20 }}
              >
                {isRegistering && (
                  <div>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontWeight: 600,
                        color: "#334155",
                        marginBottom: 8,
                      }}
                    >
                      <User style={{ width: 16, height: 16 }} />
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: "1px solid #cbd5e1",
                        borderRadius: 8,
                        fontSize: 16,
                        outline: "none",
                        marginBottom: 0,
                      }}
                      placeholder="Enter your full name"
                    />
                  </div>
                )}
                <div>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontWeight: 600,
                      color: "#334155",
                      marginBottom: 8,
                    }}
                  >
                    <Mail style={{ width: 16, height: 16 }} />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #cbd5e1",
                      borderRadius: 8,
                      fontSize: 16,
                      outline: "none",
                      marginBottom: 0,
                    }}
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontWeight: 600,
                      color: "#334155",
                      marginBottom: 8,
                    }}
                  >
                    <Lock style={{ width: 16, height: 16 }} />
                    Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px 80px 12px 16px",
                        border: "1px solid #cbd5e1",
                        borderRadius: 8,
                        fontSize: 16,
                        outline: "none",
                        marginBottom: 0,
                      }}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#2563eb",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff style={{ width: 22, height: 22 }} />
                      ) : (
                        <Eye style={{ width: 22, height: 22 }} />
                      )}
                    </button>
                  </div>
                </div>
                {isRegistering && (
                  <div>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontWeight: 600,
                        color: "#334155",
                        marginBottom: 8,
                      }}
                    >
                      <Lock style={{ width: 16, height: 16 }} />
                      Confirm Password
                    </label>
                    <div style={{ position: "relative" }}>
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        style={{
                          width: "100%",
                          padding: "12px 80px 12px 16px",
                          border: "1px solid #cbd5e1",
                          borderRadius: 8,
                          fontSize: 16,
                          outline: "none",
                          marginBottom: 0,
                        }}
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        style={{
                          position: "absolute",
                          right: 12,
                          top: "50%",
                          transform: "translateY(-50%)",
                          color: "#2563eb",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                        }}
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff style={{ width: 22, height: 22 }} />
                        ) : (
                          <Eye style={{ width: 22, height: 22 }} />
                        )}
                      </button>
                    </div>
                  </div>
                )}
                {error && (
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 8,
                      fontSize: 14,
                      marginTop: 0,
                      marginBottom: 0,
                      background: error.includes("successfully")
                        ? "#f0fdf4"
                        : "#fef2f2",
                      color: error.includes("successfully")
                        ? "#16a34a"
                        : "#dc2626",
                      border: error.includes("successfully")
                        ? "1px solid #bbf7d0"
                        : "1px solid #fecaca",
                      textAlign: "center",
                    }}
                  >
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%",
                    background: "#2563eb",
                    color: "white",
                    fontWeight: 600,
                    padding: "14px 0",
                    borderRadius: 8,
                    fontSize: 18,
                    boxShadow: "0 2px 8px rgba(37,99,235,0.10)",
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    marginTop: 0,
                  }}
                >
                  {loading ? (
                    <>
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          border: "2px solid #bfdbfe",
                          borderTop: "2px solid #2563eb",
                          borderRadius: "50%",
                          display: "inline-block",
                          animation: "spin 1s linear infinite",
                        }}
                      />
                      {isRegistering ? "Registering..." : "Signing in..."}
                    </>
                  ) : (
                    <>
                      {isRegistering ? "Create Account" : "Sign In"}
                      <Heart style={{ width: 20, height: 20 }} />
                    </>
                  )}
                </button>
              </form>
              <div style={{ marginTop: 24, textAlign: "center" }}>
                <button
                  onClick={toggleMode}
                  style={{
                    color: "#2563eb",
                    fontWeight: 500,
                    fontSize: 15,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  {isRegistering
                    ? "Already have an account? Sign in"
                    : "Need an account? Register now"}
                </button>
              </div>
              <div
                style={{
                  marginTop: 32,
                  paddingTop: 24,
                  borderTop: "1px solid #e5e7eb",
                }}
              >
                <p
                  style={{
                    textAlign: "center",
                    fontSize: 12,
                    color: "#64748b",
                  }}
                >
                  Secure healthcare platform • HIPAA compliant • 24/7 support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
