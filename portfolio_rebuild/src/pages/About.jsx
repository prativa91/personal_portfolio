import SectionHeading from "../components/SectionHeading.jsx";

export default function About() {
  return (
    <section className="section page-section">
      <SectionHeading eyebrow="INTRODUCTION" title="About me" description="A little about my education, interests and development journey." />
      <div className="content-card">
        <h2>Computer Engineering graduate</h2>
        <p>I am a recent Computer Engineering graduate from Nepal with an interest in building reliable backend systems and exploring practical applications of artificial intelligence. My learning journey has included Python, Django, REST APIs, databases, and retrieval-augmented generation.</p>
        <p>I value clear problem-solving, continuous learning and building projects that address practical needs.</p>
      </div>
      <div className="info-grid">
        <div className="info-card"><span className="eyebrow">EDUCATION</span><h3>Bachelor's in Computer Engineering</h3><p>Academic percentage: 72.37%</p></div>
        <div className="info-card"><span className="eyebrow">INTERESTS</span><h3>Backend & AI</h3><p>Python development, APIs, NLP, RAG and software engineering.</p></div>
      </div>
    </section>
  );
}