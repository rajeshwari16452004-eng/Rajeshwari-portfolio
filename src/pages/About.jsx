function About() {
  return (
    <section
      style={{
        minHeight: "80vh",
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "20px", color: "#111" }}>About Me</h1>
      <p style={{ fontSize: "16px", color: "#555", lineHeight: "1.8", marginBottom: "20px" }}>
        Hi! I’m Rajeshwari, a passionate Frontend Developer with a love for building clean,
        responsive, and user-friendly web applications. I enjoy turning designs into
        interactive experiences using React and Tailwind CSS.
      </p>
      <p style={{ fontSize: "16px", color: "#555", lineHeight: "1.8" }}>
        My goal is to create web apps that are not only visually appealing but also
        performant and accessible. I’m always learning new technologies and improving
        my skills to build modern web experiences.
      </p>
    </section>
  );
}

export default About;
