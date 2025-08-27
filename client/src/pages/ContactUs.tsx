import React, { useState } from "react";

const ContactUs: React.FC = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const response = await fetch("https://formspree.io/f/mldwddqd", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });
    if (response.ok) {
      setSuccess(true);
      form.reset();
    }
  };

  return (
    <section
      id="contact"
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
          maxWidth: 500,
          margin: "0 auto",
          width: "100%",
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
            textAlign: "center",
            color: "#1e40af",
            marginBottom: "2rem",
            textShadow: "2px 2px 4px rgba(0,0,0,0.10)",
          }}
        >
          Contact Us
        </h2>
        {success ? (
          <div
            style={{
              color: "#16a34a",
              textAlign: "center",
              fontWeight: 600,
              fontSize: "1.2rem",
              margin: "2rem 0",
            }}
          >
            Thank you for reaching out! Your message has been received, and we’ll
            get back to you shortly.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              background: "#f0f9ff",
              borderRadius: "1rem",
              boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
              padding: "2rem 1rem",
              marginBottom: 0,
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "0.75rem",
                border: "1px solid #bae6fd",
                marginBottom: "1rem",
                fontSize: "1.1rem",
              }}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "0.75rem",
                border: "1px solid #bae6fd",
                marginBottom: "1rem",
                fontSize: "1.1rem",
              }}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "0.75rem",
                border: "1px solid #bae6fd",
                marginBottom: "1rem",
                fontSize: "1.1rem",
              }}
              rows={4}
              required
            />
            <button
              type="submit"
              style={{
                width: "100%",
                background: "#1d4ed8",
                color: "#fff",
                padding: "0.75rem 0",
                borderRadius: "0.75rem",
                fontWeight: "bold",
                fontSize: "1.1rem",
                border: 0,
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                cursor: "pointer",
                transition: "background 0.2s, color 0.2s",
              }}
            >
              Send Message
            </button>
          </form>
        )}
        <div
          style={{
            textAlign: "center",
            marginTop: "2rem",
            color: "#1e3a8a",
          }}
        >
          <p>
            Or call us at{" "}
            <span style={{ fontWeight: 700 }}>+1 234 567 890</span>
          </p>
          <p>123 Healing Way, Wellness City</p>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
