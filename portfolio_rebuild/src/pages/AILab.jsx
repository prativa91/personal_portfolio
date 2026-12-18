import SectionHeading from "../components/SectionHeading.jsx";

const experiments = [
  { title: "Nepali Legal Assistant", type: "RAG · Multilingual retrieval", description: "A domain-focused informational assistant for traffic and citizenship service information in Nepali.", state: "Academic project" },
  { title: "Multilingual Sentiment Analysis", type: "NLP · XLM-RoBERTa", description: "An ongoing experiment exploring multilingual sentiment classification and model fine-tuning.", state: "In development" }
];

export default function AILab() {
  return (
    <section className="section page-section">
      <SectionHeading eyebrow="EXPERIMENTS" title="AI Lab" description="A space for applied AI projects, prototypes and learning experiments." />
      <div className="project-grid">{experiments.map((item) => <article className="project-card" key={item.title}><span className="pill">{item.type}</span><h3>{item.title}</h3><p>{item.description}</p><span className="status">{item.state}</span></article>)}</div>
      <p className="note">These are project descriptions, not claims that a live AI demo is currently hosted.</p>
    </section>
  );
}