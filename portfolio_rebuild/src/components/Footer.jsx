export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Portfolio</span>
        <span>Built with React</span>
      </div>
    </footer>
  );
}