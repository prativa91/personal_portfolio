
import SectionHeading from "../components/SectionHeading.jsx";

const experiments = [
  {
    title: "Nepali Constitution Assistant",
    type: "RAG · Generative AI",
    description:
      "A Retrieval-Augmented Generation (RAG) application that answers questions about the Constitution of Nepal using relevant retrieved constitutional information. It combines document retrieval with AI-generated responses.",
    technologies: [
      "Python",
      "FAISS",
      "Sentence Transformers",
      "FastAPI",
      "LLM"
    ],
    state: "Academic Project",
    github: "https://github.com/prativa91/Nepal-constitution-rag",
    demo: "https://reportmissingimportsmdschemehttpsapporityappcomseverity4messag.streamlit.app/"
  },
  {
    title: "Nepali Sentiment Analysis",
    type: "NLP · Machine Learning",
    description:
      "An NLP-based project focused on analyzing Nepali text and classifying sentiment into positive, negative and neutral categories. Exploring multilingual language processing and model fine-tuning.",
    technologies: [
      "Python",
      "NLP",
      "Machine Learning",
      "XLM-RoBERTa"
    ],
    
    github: "https://github.com/prativa91/nepali-sentiment-analysis",
    demo: "https://nepali-sentiment-analysis-vwkyvybvcwxxc6whj3cbbj.streamlit.app/"
  }
];

export default function AILab() {
  return (
    <section className="section page-section">
      <SectionHeading
        eyebrow="AI & MACHINE LEARNING"
        title="AI Lab"
        description="Exploring artificial intelligence, natural language processing and practical AI applications through projects and experiments."
      />

      <div className="project-grid">
        {experiments.map((item) => (
          <article className="project-card" key={item.title}>
            <span className="pill">{item.type}</span>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <div className="technology-list">
              {item.technologies.map((tech) => (
                <span className="pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <span className="status">{item.state}</span>

            <div className="project-links">
              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              )}

              {item.demo && (
                <a
                  href={item.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="note">
        These projects represent academic work and ongoing
        development. Live demonstrations will be added when available.
      </p>
    </section>
  );
}
