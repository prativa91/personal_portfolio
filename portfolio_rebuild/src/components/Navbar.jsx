import { NavLink, Link } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/ai-lab", "AI Lab"],
  ["/contact", "Contact"]
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link className="brand" to="/">Portfolio<span>.</span></Link>
        <div className="nav-links">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}