
import SectionHeading from "../components/SectionHeading.jsx";

export default function Contact() {
  return (
    <section className="section page-section">
      <SectionHeading
        eyebrow="CONTACT"
        title="Let's Connect"
        description="I'm open to connecting with developers, discussing projects, exploring collaboration opportunities, and learning about entry-level career opportunities."
      />

      <div className="content-card contact-card">
        <h2>Get in Touch</h2>

        <p>
          I'm always interested in connecting with developers and
          collaborating on innovative projects involving backend
          development, artificial intelligence, and machine learning.
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:prativakunwar91@gmail.com">
            prativakunwar91@gmail.com
          </a>
        </p>

        <p>
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/prativa91"
            target="_blank"
            rel="noreferrer"
          >
            github.com/prativa91
          </a>
        </p>

        <p>
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/pra-tiva/"
            target="_blank"
            rel="noreferrer"
          >
            View My LinkedIn Profile
          </a>
        </p>

        <p>
          I look forward to connecting, sharing ideas, and
          exploring opportunities to grow and contribute.
        </p>
      </div>
    </section>
  );
}
