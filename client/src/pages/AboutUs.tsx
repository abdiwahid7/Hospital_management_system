import React from "react";

const AboutUs: React.FC = () => (
  <section
    id="about"
    style={{
      padding: "5rem 0",
      background: "linear-gradient(to bottom right, #dbeafe, #bfdbfe)",
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
    }}
  >
    <div
      style={{
        maxWidth: 700,
        margin: "0 auto",
        textAlign: "center",
        background: "rgba(255,255,255,0.85)",
        borderRadius: "1.5rem",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        padding: "3rem 2rem",
      }}
    >
      <h2
        style={{
          fontSize: "2.5rem",
          fontWeight: 900,
          color: "#1e40af",
          marginBottom: "2rem",
          textShadow: "2px 2px 4px rgba(0,0,0,0.10)",
        }}
      >
        About Us
      </h2>
      <p
        style={{
          fontSize: "1.25rem",
          color: "#1e3a8a",
          marginBottom: "1.5rem",
        }}
      >
        LovingCare Hospital has been serving the community for over 20 years,
        providing compassionate, patient-centered care. Our team of dedicated
        professionals is committed to your well-being, offering a wide range of
        medical services in a state-of-the-art facility.
      </p>
      <p
        style={{
          fontSize: "1.25rem",
          color: "#2563eb",
        }}
      >
        We believe in treating every patient like family, ensuring comfort,
        dignity, and the highest standards of medical excellence. Experience
        healthcare with heart, where you always come first.
      </p>
    </div>
  </section>
);

export default AboutUs;
