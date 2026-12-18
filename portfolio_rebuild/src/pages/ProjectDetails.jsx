import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects.js";
import NotFound from "./NotFound.jsx";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;
  return (
    <section className="section page-section">
      <Link className="text-link" to="/projects">← Back to projects</Link>
      <div className="detail-card">
        <span className="pill">{project.category}</span>
        <h1>{project.title}</h1>
        <p className="section-description">{project.description}</p>
        <p className="status">{project.status}</p>
        <h2>Key points</h2>
        <ul className="feature-list">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        <h2>Technologies</h2>
        <div className="tag-list">{project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
        {(project.github || project.demo) && <div className="button-row link-row">{project.github && <a className="button secondary" href={project.github} target="_blank" rel="noreferrer">GitHub</a>}{project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noreferrer">Live demo</a>}</div>}
        {!project.github && !project.demo && <p className="note">Project repository and demo links can be added when publicly available.</p>}
      </div>
    </section>
  );
}