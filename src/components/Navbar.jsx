import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = {
    marginRight: "30px",
    textDecoration: "none",
    color: "#fff",
    fontWeight: "500",
    transition: "color 0.3s",
  };

  const activeLinkStyle = {
    color: "#2563eb",
  };

  return (
    <nav style={{ padding: "16px", backgroundColor: "#0c0a0a" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <NavLink to="/" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}>Home</NavLink>
        <NavLink to="/about" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}>About</NavLink>
        <NavLink to="/skills" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}>Skills</NavLink>
        <NavLink to="/projects" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}>Projects</NavLink>
        <NavLink to="/contact" style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}>Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
