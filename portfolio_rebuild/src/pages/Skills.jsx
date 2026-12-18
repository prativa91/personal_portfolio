import SectionHeading from "../components/SectionHeading.jsx";

const groups = [
  { title: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { title: "Backend development", items: ["Django", "Django REST Framework", "FastAPI", "REST APIs"] },
  { title: "AI & data", items: ["NLP fundamentals", "RAG", "FAISS", "Sentence Transformers", "OpenAI API"] },
  { title: "Tools & databases", items: ["Git", "GitHub", "PostgreSQL", "SQLite", "VS Code"] },
  { title: "Frontend", items: ["HTML", "CSS", "React (learning)"] }
];

export default function Skills() {
  return (
    <section className="section page-section">
      <SectionHeading eyebrow="TOOLKIT" title="Skills & technologies" description="Technologies I have used in projects or am actively learning." />
      <div className="skills-grid">
        {groups.map((group) => <article className="skill-card" key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}
      </div>
      <p className="note">Skill levels vary by technology; this list includes both hands-on project experience and ongoing learning.</p>
    </section>
  );
}