import SectionHeading from "../components/SectionHeading.jsx";

export default function Experience() {
  return (
    <section className="section page-section">
      <SectionHeading eyebrow="LEARNING JOURNEY" title="Experience & development" description="Project-based experience, academic learning and ongoing technical development." />
      <div className="timeline">
        <article className="timeline-item"><span className="timeline-dot"></span><div className="content-card"><p className="eyebrow">PROJECT EXPERIENCE</p><h3>Backend and API development</h3><p>Built learning and personal projects using Django, Django REST Framework and Python, including task management and API-based applications.</p></div></article>
        <article className="timeline-item"><span className="timeline-dot"></span><div className="content-card"><p className="eyebrow">FINAL-YEAR PROJECT</p><h3>Nepali Legal Assistant</h3><p>Worked on a Nepali-language retrieval-augmented assistant for general information about traffic and citizenship services.</p></div></article>
        <article className="timeline-item"><span className="timeline-dot"></span><div className="content-card"><p className="eyebrow">CONTINUOUS LEARNING</p><h3>AI, machine learning and frontend</h3><p>Exploring multilingual NLP, model fine-tuning concepts and React while strengthening software development fundamentals.</p></div></article>
      </div>
      <p className="note">This section describes academic, personal-project and learning experience; it does not claim professional employment.</p>
    </section>
  );
}