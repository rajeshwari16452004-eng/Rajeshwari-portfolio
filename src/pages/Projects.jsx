function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "My personal portfolio built with React and Tailwind CSS.",
      link: "#"
    },
    {
      title: "Todo App",
      description: "A simple Todo app with React Hooks and localStorage.",
      link: "#"
    },
    {
      title: "E-commerce UI",
      description: "Frontend layout for an e-commerce store using React.",
      link: "#"
    },
  ];

  return (
    <section
      style={{
        minHeight: "80vh",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "40px" }}>Projects</h1>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px"
      }}>
        {projectList.map((project, index) => (
          <div
            key={index}
            style={{
              borderRadius: "12px",
              padding: "20px",
              width: "90%",
              maxWidth: "250px",
              textAlign: "left",
              backgroundColor: "#f9f9f9",
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
            }}
          >
            <h2 style={{ fontSize: "20px", marginBottom: "10px", color: "#111" }}>{project.title}</h2>
            <p style={{ fontSize: "14px", color: "#555", marginBottom: "10px" }}>{project.description}</p>
            <a
              href={project.link}
              style={{
                color: "#2563eb",
                textDecoration: "underline",
                fontWeight: "500"
              }}
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
