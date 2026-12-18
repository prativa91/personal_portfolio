
import { Link } from "react-router-dom";
import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            COMPUTER ENGINEERING GRADUATE · AI/ML · BACKEND DEVELOPMENT
          </p>

          <h1>
            Hi, I'm <span>Prativa Kunwar.</span>
            <br />
            Building useful digital experiences with code and curiosity.
          </h1>

          <p className="hero-description">
            I am a Computer Engineering graduate passionate about
            Artificial Intelligence, Machine Learning, and Backend
            Development. I enjoy building practical applications,
            exploring emerging technologies, and turning ideas into
            useful digital solutions.
          </p>

          <div className="button-row">
            <Link className="button primary" to="/projects">
              Explore Projects
            </Link>

            <Link className="button secondary" to="/contact">
              Contact Me
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="orb">{"</>"}</div>

          <p className="panel-label">CURRENT FOCUS</p>

          <h2>
            AI & Machine Learning
          </h2>

          <p>
            Exploring NLP, multilingual models, RAG applications,
            and practical AI solutions.
          </p>

          <p className="panel-label">ALSO DEVELOPING SKILLS IN</p>

          <h2>Backend Development</h2>

          <div className="mini-tags">
            <span>Python</span>
            <span>AI/ML</span>
            <span>NLP</span>
            <span>RAG</span>
            <span>Django</span>
            <span>DRF</span>
            <span>FastAPI</span>
            <span>React</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Featured Projects</h2>
          </div>

          <Link className="text-link" to="/projects">
            View all projects →
          </Link>
        </div>

        <div className="project-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="cta-panel">
        <div>
          <p className="eyebrow">HAVE AN IDEA?</p>
          <h2>Let's build something meaningful.</h2>
          <p>
            Open to learning, collaboration, and opportunities
            to grow in AI/ML and software development.
          </p>
        </div>

        <Link className="button primary" to="/contact">
          Get in Touch
        </Link>
      </section>
    </>
  );
}
