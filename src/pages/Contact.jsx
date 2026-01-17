import { FaGithub, FaLinkedin } from "react-icons/fa";
function Contact() {
  return (
    <section
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>Contact Me</h1>
      <p style={{ fontSize: "16px", marginBottom: "30px", color: "#555", maxWidth: "600px" }}>
        Have a question or want to work together? Send me a message!
      </p>

      <form style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        width: "100%",
        maxWidth: "400px"
      }}>
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "14px",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = "#2563eb";
            e.currentTarget.style.boxShadow = "0 0 5px rgba(37,99,235,0.5)";
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = "#ccc";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "14px",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = "#2563eb";
            e.currentTarget.style.boxShadow = "0 0 5px rgba(37,99,235,0.5)";
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = "#ccc";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "14px",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = "#2563eb";
            e.currentTarget.style.boxShadow = "0 0 5px rgba(37,99,235,0.5)";
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = "#ccc";
            e.currentTarget.style.boxShadow = "none";
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            padding: "12px 20px",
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
          Send Message
        </button>
      </form>
            {/* Social Icons */}
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#000" }}
        >
          <FaGithub size={32} />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#0A66C2" }}
        >
          <FaLinkedin size={32} />
        </a>
      </div>
    </section>
  );
}

export default Contact;
