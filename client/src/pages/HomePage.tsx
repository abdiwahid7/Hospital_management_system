import React from "react";
import HomeNavbar from "../components/Layout/HomeNavbar";

export default function HomePage() {
  return (
    <div style={{ background: '#f4f6fa', minHeight: '100vh' }}>
      <HomeNavbar />
      <div style={{ paddingTop: 80 }}>
        {/* Home Section */}
        <section id="home" style={{ minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'white', marginBottom: 40 }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, color: '#2563eb', marginBottom: 16 }}>Welcome to MEDICARE+</h1>
          <p style={{ fontSize: 20, color: '#334155', maxWidth: 600, textAlign: 'center' }}>
            Your trusted partner in modern, secure, and loving hospital care.
          </p>
        </section>
        {/* About Section */}
        <section id="about" style={{ minHeight: 300, background: '#e0e7ff', borderRadius: 16, margin: '40px auto', maxWidth: 900, padding: 40 }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>About Us</h2>
          <p style={{ fontSize: 18, color: '#334155' }}>
            MEDICARE+ is dedicated to providing compassionate, technology-driven healthcare for all. Our platform empowers patients, doctors, and staff with seamless access to records, appointments, and support.
          </p>
        </section>
        {/* Services Section */}
        <section id="services" style={{ minHeight: 300, background: 'white', borderRadius: 16, margin: '40px auto', maxWidth: 900, padding: 40, boxShadow: '0 2px 12px rgba(37,99,235,0.06)' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Our Services</h2>
          <ul style={{ fontSize: 18, color: '#334155', lineHeight: 2 }}>
            <li>24/7 Patient Portal Access</li>
            <li>Online Appointment Scheduling</li>
            <li>Secure Medical Records</li>
            <li>Doctor & Staff Dashboards</li>
            <li>Emergency Support</li>
            <li>Modern, Loving Care</li>
          </ul>
        </section>
        {/* Contact Section */}
        <section id="contact" style={{ minHeight: 300, background: '#e0e7ff', borderRadius: 16, margin: '40px auto', maxWidth: 900, padding: 40 }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Contact Us</h2>
          <p style={{ fontSize: 18, color: '#334155', marginBottom: 16 }}>
            Have questions or need help? Reach out to our support team anytime.
          </p>
          <p style={{ fontSize: 18, color: '#2563eb', fontWeight: 600 }}>Email: support@medicareplus.com</p>
          <p style={{ fontSize: 18, color: '#2563eb', fontWeight: 600 }}>Phone: +1 (800) 123-4567</p>
        </section>
      </div>
    </div>
  );
}
