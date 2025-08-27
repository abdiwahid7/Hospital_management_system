import { FaRegClock, FaUserNurse, FaClinicMedical } from "react-icons/fa";

const serviceData = [
  {
    title: "24/7 Emergency Care",
    desc: "Round-the-clock emergency services with rapid response and expert care.",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    icon: FaRegClock,
    iconClass: "text-6xl text-blue-500 mb-4 drop-shadow-lg",
    bg: "from-blue-50 to-white",
  },
  {
    title: "Expert Nursing Staff",
    desc: "Highly trained nurses providing compassionate and personalized care.",
    img: "/ExpertNursingStaffLogo.svg",
    icon: FaUserNurse,
    iconClass: "text-6xl text-pink-400 mb-4 drop-shadow-lg",
    bg: "from-pink-50 to-white",
  },
  {
    title: "Modern Medical Clinics",
    desc: "State-of-the-art clinics equipped for all your health needs.",
    img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    icon: FaClinicMedical,
    iconClass: "text-6xl text-yellow-400 mb-4 drop-shadow-lg",
    bg: "from-yellow-50 to-white",
  },
];

const Services: React.FC = () => (
  <section
    id="services"
    style={{
      padding: "5rem 0",
      background: "linear-gradient(to bottom right, #dbeafe, #bfdbfe)",
      minHeight: "80vh",
      display: "flex",
      flexDirection: "column",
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
        marginBottom: "2.5rem",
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
        Our Services
      </h2>
      <p
        style={{
          fontSize: "1.25rem",
          color: "#1e3a8a",
        }}
      >
        We offer a loving, modern approach to healthcare—focused on your
        comfort, safety, and happiness.
      </p>
    </div>

    <div
      style={{
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 1.5rem",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2.5rem",
        }}
      >
        {serviceData.map((service) => (
          <div
            key={service.title}
            style={{
              background: "#fff",
              borderRadius: "1.5rem",
              boxShadow: "0 8px 20px rgba(0,0,0,0.10)",
              padding: "2.5rem 1.5rem",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.04)";
              e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.13)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.10)";
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1.5rem",
              }}
            >
              <img
                src={service.img}
                alt={service.title}
                style={{
                  width: 100,
                  height: 100,
                  objectFit: "cover",
                  borderRadius: "50%",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.10)",
                  border: "4px solid #fff",
                }}
                loading="lazy"
              />
            </div>
            {service.icon({
              style: {
                fontSize: "3rem",
                color: service.iconClass.includes("blue")
                  ? "#3b82f6"
                  : service.iconClass.includes("pink")
                  ? "#f472b6"
                  : "#facc15",
                marginBottom: "1rem",
              },
            })}
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#1d4ed8",
                marginBottom: "0.75rem",
                marginTop: "1rem",
              }}
            >
              {service.title}
            </h3>
            <p style={{ color: "#1e3a8a", fontSize: "1.1rem" }}>
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
