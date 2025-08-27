import HomeNavbar from "../components/Layout/HomeNavbar";
import { FaRegHeart, FaRegSmile, FaRegCalendarCheck } from "react-icons/fa";

export default function HomePage() {
  return (
    <div
      style={{
        background: "linear-gradient(to bottom right, #dbeafe, #bfdbfe)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <HomeNavbar />
      <main style={{ flex: 1, paddingTop: "6rem" }}>
        {/* Hero Section */}
        <section
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "3rem",
            padding: "4rem 1.5rem",
            background: "rgba(255,255,255,0.85)",
            borderRadius: "1.5rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            maxWidth: "1000px",
            margin: "2.5rem auto 4rem",
          }}
        >
          <div style={{ flex: 1, textAlign: "center" }}>
            <h1
              style={{
                fontSize: "3.5rem",
                fontWeight: 900,
                color: "#1d4ed8",
                marginBottom: "1.5rem",
                textShadow: "2px 2px 4px rgba(0,0,0,0.15)",
              }}
            >
              Welcome to <span style={{ color: "#facc15" }}>LovingCare</span>{" "}
              Hospital
            </h1>
            <p
              style={{
                fontSize: "1.25rem",
                color: "#1e3a8a",
                marginBottom: "2rem",
                maxWidth: "550px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Where compassion meets excellence. We care for you and your loved
              ones with warmth, skill, and a smile.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                justifyContent: "center",
              }}
            >
              <a
                href="/services"
                style={{
                  background: "#1d4ed8",
                  color: "#fff",
                  padding: "0.75rem 2rem",
                  borderRadius: "0.75rem",
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                  textDecoration: "none",
                }}
              >
                Our Services
              </a>
              <a
                href="/contact"
                style={{
                  background: "#facc15",
                  color: "#1e3a8a",
                  padding: "0.75rem 2rem",
                  borderRadius: "0.75rem",
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                  textDecoration: "none",
                }}
              >
                Contact Us
              </a>
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <img
              src="/login-bg.jpg"
              alt="Hospital Welcome"
              style={{
                borderRadius: "1rem",
                boxShadow: "0 12px 25px rgba(0,0,0,0.2)",
                width: "100%",
                maxWidth: "320px",
                border: "4px solid #e0f2fe",
              }}
            />
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          style={{
            maxWidth: "900px",
            margin: "0 auto 4rem",
            padding: "0 1.5rem",
          }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "bold",
              textAlign: "center",
              color: "#1e40af",
              marginBottom: "2rem",
            }}
          >
            Why You'll Love Us
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem",
            }}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: "1rem",
                padding: "2rem",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              {FaRegHeart({
                style: {
                  fontSize: "3rem",
                  color: "#f472b6",
                  marginBottom: "1rem",
                },
              })}
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  color: "#1d4ed8",
                  marginBottom: "0.75rem",
                }}
              >
                Heartfelt Care
              </h3>
              <p style={{ color: "#1e3a8a" }}>
                We treat every patient like family, with empathy and love in
                every interaction.
              </p>
            </div>
            <div
              style={{
                background: "#fff",
                borderRadius: "1rem",
                padding: "2rem",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              {FaRegSmile({
                style: {
                  fontSize: "3rem",
                  color: "#facc15",
                  marginBottom: "1rem",
                },
              })}
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  color: "#1d4ed8",
                  marginBottom: "0.75rem",
                }}
              >
                Friendly Staff
              </h3>
              <p style={{ color: "#1e3a8a" }}>
                Our team is always ready with a smile, making your experience
                warm and welcoming.
              </p>
            </div>
            <div
              style={{
                background: "#fff",
                borderRadius: "1rem",
                padding: "2rem",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              {FaRegCalendarCheck({
                style: {
                  fontSize: "3rem",
                  color: "#4ade80",
                  marginBottom: "1rem",
                },
              })}
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  color: "#1d4ed8",
                  marginBottom: "0.75rem",
                }}
              >
                Easy Appointments
              </h3>
              <p style={{ color: "#1e3a8a" }}>
                Book visits online, anytime. We make healthcare simple and
                stress-free.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section
          style={{
            textAlign: "center",
            padding: "3rem 1rem",
            background: "#1d4ed8",
            borderRadius: "1rem",
            maxWidth: "750px",
            margin: "0 auto 4rem",
            boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
          }}
        >
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            Ready to experience loving care?
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#dbeafe",
              marginBottom: "1.5rem",
            }}
          >
            Join our family and let us care for you with heart and expertise.
          </p>
          <a
            href="/register"
            style={{
              background: "#facc15",
              color: "#1e3a8a",
              padding: "0.75rem 2rem",
              borderRadius: "0.75rem",
              fontWeight: "bold",
              fontSize: "1.1rem",
              textDecoration: "none",
              boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
            }}
          >
            Register Now
          </a>
        </section>
      </main>
    </div>
  );
}
