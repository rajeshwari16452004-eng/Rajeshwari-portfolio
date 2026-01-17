import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "40px", marginBottom: "15px", color: "#111" }}>
        Hi, I’m Rajeshwari 👋
      </h1>

      <h2 style={{ fontSize: "22px", color: "#555", marginBottom: "25px" }}>
        Frontend Developer | React Enthusiast
      </h2>

      <p style={{ maxWidth: "600px", marginBottom: "35px", color: "#666", lineHeight: "1.6" }}>
        I build clean, responsive, and user-friendly web applications using React. 
        I love turning ideas into beautiful interfaces and creating interactive experiences.
      </p>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          onClick={() => navigate("/projects")}
          style={{
            padding: "12px 25px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "white",
            cursor: "pointer",
            borderRadius: "8px",
            fontSize: "16px",
            transition: "background-color 0.3s, transform 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = "#1d4ed8";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = "#2563eb";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          View Projects
        </button>

        <button
          onClick={() => navigate("/contact")}
          style={{
            padding: "12px 25px",
            border: "2px solid #2563eb",
            backgroundColor: "white",
            color: "#2563eb",
            cursor: "pointer",
            borderRadius: "8px",
            fontSize: "16px",
            transition: "background-color 0.3s, color 0.3s, transform 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = "#2563eb";
            e.currentTarget.style.color = "white";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = "white";
            e.currentTarget.style.color = "#2563eb";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Contact Me
        </button>
      </div>
    </section>
  );
}

export default Home;
