
import SectionHeading from "../components/SectionHeading.jsx";

export default function Experience() {
  return (
    <section className="section page-section">
      <SectionHeading
        eyebrow="LEARNING JOURNEY"
        title="Experience & Development"
        description="My journey through AI/ML training, backend development, academic learning and personal projects."
      />

      <div className="timeline">

        <article className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="content-card">
            <p className="eyebrow">AI/ML TRAINING | 6 MONTHS</p>
            <h3>Women in Animation Nepal</h3>
            <p>
              Participated in AI and Machine Learning training,
              developing foundational knowledge of artificial
              intelligence, machine learning and practical applications.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="content-card">
            <p className="eyebrow">ACADEMIC LEARNING / PRACTICAL TRAINING | 2 MONTHS</p>
            <h3>Django Backend Development</h3>
            <p>
              Learned Django and Python backend development.
              Practiced building web applications, implementing
              CRUD operations, database integration, authentication
              and backend functionality.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="content-card">
            <p className="eyebrow">ACADEMIC LEARNING | 1 MONTH</p>
            <h3>React Frontend Development</h3>
            <p>
              Learned React fundamentals during college, including
              JSX, components, props and state. Practiced
              component-based frontend development.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="content-card">
            <p className="eyebrow">PROJECT EXPERIENCE</p>
            <h3>Backend and API Development</h3>
            <p>
              Built academic and personal projects using Python,
              Django and Django REST Framework, including task
              management systems and REST API applications.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="content-card">
            <p className="eyebrow">FINAL-YEAR PROJECT</p>
            <h3>Nepali Legal Assistant</h3>
            <p>
              Developed a Nepali-language Retrieval-Augmented
              Generation (RAG) assistant providing general
              information about traffic and citizenship services.
            </p>
          </div>
        </article>

      </div>

      <p className="note">
        This section represents academic learning, training and
        personal project experience. It does not claim professional
        employment experience.
      </p>
    </section>
  );
}
