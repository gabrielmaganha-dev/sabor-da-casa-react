import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar({ user, onLoginClick, onCadastroClick, onLogout }) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#sobre", label: "Sobre" },
    { href: "#menu", label: "Menu" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">Pular para o conteúdo principal</a>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`} role="banner">
        <div className="container navbar__inner">
          <a href="#home" className="navbar__logo" aria-label="Sabor da Casa - Início">
            <span aria-hidden="true">🍰</span>
            <span>Sabor da Casa</span>
          </a>
          <nav aria-label="Navegação principal">
            <ul className={`navbar__links ${menuAberto ? "navbar__links--aberto" : ""}`} role="list">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="navbar__link" onClick={() => setMenuAberto(false)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="navbar__auth">
            {user ? (
              <div className="navbar__user">
                <span>Olá, {user.nome.split(" ")[0]} 👋</span>
                <button className="btn-outline" onClick={onLogout}>Sair</button>
              </div>
            ) : (
              <>
                <button className="btn-outline" onClick={onLoginClick}>Entrar</button>
                <button className="btn-primario" onClick={onCadastroClick}>Cadastrar</button>
              </>
            )}
          </div>
          <button className="navbar__hamburger" onClick={() => setMenuAberto(!menuAberto)} aria-expanded={menuAberto} aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}>
            <span aria-hidden="true">{menuAberto ? "✕" : "☰"}</span>
          </button>
        </div>
      </header>
    </>
  );
}