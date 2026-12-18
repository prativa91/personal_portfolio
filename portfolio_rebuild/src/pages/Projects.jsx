import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section className="section page-section">
      <SectionHeading eyebrow="PORTFOLIO" title="Projects" description="A selection of academic and personal projects across backend development and AI." />
      <div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>
  );
}