import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="card-topline">
        <span className="pill">{project.category}</span>
        <span className="status">{project.status}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tag-list">
        {project.technologies.slice(0, 4).map((tech) => <span className="tag" key={tech}>{tech}</span>)}
      </div>
      <Link className="text-link" to={`/projects/${project.slug}`}>View project details →</Link>
    </article>
  );
}