import React from "react";
import { Link } from "react-router-dom";

export default function HomeNavbar() {
  return (
    <nav style={{
      width: '100%',
      background: '#2563eb',
      color: 'white',
      padding: '18px 0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(37,99,235,0.08)',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 100,
    }}>
      <div style={{ width: '90%', maxWidth: 1200, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 800, fontSize: 24, letterSpacing: 1 }}>MEDICARE+</span>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          <a href="#home" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Home</a>
          <a href="#about" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>About</a>
          <a href="#services" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Services</a>
          <a href="#contact" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Contact</a>
          <Link to="/login" style={{ color: '#2563eb', background: 'white', borderRadius: 8, padding: '8px 20px', fontWeight: 700, textDecoration: 'none', marginLeft: 16 }}>Login</Link>
          <Link to="/register" style={{ color: '#2563eb', background: 'white', borderRadius: 8, padding: '8px 20px', fontWeight: 700, textDecoration: 'none' }}>Register</Link>
        </div>
      </div>
    </nav>
  );
}
