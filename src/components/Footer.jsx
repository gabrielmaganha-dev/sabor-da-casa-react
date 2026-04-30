import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <span className="footer__logo">🍰 Sabor da Casa</span>
        <p className="footer__copy">
          © {new Date().getFullYear()} Sabor da Casa. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}