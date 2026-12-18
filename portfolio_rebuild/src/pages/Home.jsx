import { Link } from "react-router-dom";
import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">COMPUTER ENGINEERING · BACKEND · AI</p>
          <h1>Building useful digital experiences with <span>code and curiosity.</span></h1>
          <p className="hero-description">I am a Computer Engineering graduate interested in backend development, Python, and applied AI. I enjoy turning ideas into practical applications and continuously learning new technologies.</p>
          <div className="button-row">
            <Link className="button primary" to="/projects">Explore projects</Link>
            <Link className="button secondary" to="/contact">Contact me</Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="orb">{"</>"}</div>
          <p className="panel-label">CURRENT FOCUS</p>
          <h2>Backend development<br />& applied AI</h2>
          <div className="mini-tags"><span>Python</span><span>Django</span><span>FastAPI</span><span>RAG</span></div>
        </div>
      </section>
      <section className="section">
        <div className="section-title-row">
          <div><p className="eyebrow">SELECTED WORK</p><h2>Featured projects</h2></div>
          <Link className="text-link" to="/projects">View all projects →</Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <section className="cta-panel">
        <div><p className="eyebrow">HAVE AN IDEA?</p><h2>Let's build something meaningful.</h2><p>Open to learning, collaboration and entry-level opportunities.</p></div>
        <Link className="button primary" to="/contact">Get in touch</Link>
      </section>
    </>
  );
}