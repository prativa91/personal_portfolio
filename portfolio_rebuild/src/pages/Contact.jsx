import SectionHeading from "../components/SectionHeading.jsx";

export default function Contact() {
  return (
    <section className="section page-section">
      <SectionHeading eyebrow="CONTACT" title="Let's connect" description="For collaboration, project discussions, learning opportunities or entry-level roles, feel free to reach out." />
      <div className="content-card contact-card">
        <h2>Get in touch</h2>
        <p>Add your real contact details below before publishing this page.</p>
        <p><strong>Email:</strong> <a href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com</a></p>
        <p><strong>GitHub:</strong> <a href="https://github.com/YOUR_GITHUB_USERNAME" target="_blank" rel="noreferrer">github.com/YOUR_GITHUB_USERNAME</a></p>
        <p><strong>LinkedIn:</strong> Add your LinkedIn profile URL</p>
        <p className="note">Replace all placeholders with your actual links. Do not publish placeholder contact details.</p>
      </div>
    </section>
  );
}