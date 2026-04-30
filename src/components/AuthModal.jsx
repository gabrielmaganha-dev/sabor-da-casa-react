import { useState, useEffect, useRef } from "react";
import "./AuthModal.css";

export default function AuthModal({ tipo, onClose, onLogin, onSwitchTipo }) {
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const primeiroInput = useRef(null);
  const isLogin = tipo === "login";

  useEffect(() => {
    primeiroInput.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErro("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    if (!form.email || !form.senha) { setErro("Preencha todos os campos obrigatórios."); return; }
    if (!isLogin && !form.nome) { setErro("Informe seu nome."); return; }
    if (form.senha.length < 6) { setErro("A senha deve ter pelo menos 6 caracteres."); return; }
    setCarregando(true);
    await new Promise((r) => setTimeout(r, 1000));
    setCarregando(false);
    onLogin({ nome: isLogin ? form.email.split("@")[0] : form.nome, email: form.email });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
      <div className="auth-modal">
        <button className="auth-modal__fechar" onClick={onClose} aria-label="Fechar modal">✕</button>
        <div className="auth-modal__header">
          <span className="auth-modal__icone" aria-hidden="true">🍰</span>
          <h2 id="modal-titulo" className="auth-modal__titulo">
            {isLogin ? "Bem-vindo de volta!" : "Crie sua conta"}
          </h2>
          <p className="auth-modal__subtitulo">
            {isLogin ? "Entre para salvar suas receitas favoritas" : "Junte-se à nossa comunidade gastronômica"}
          </p>
        </div>
        <form className="auth-modal__form" onSubmit={handleSubmit} noValidate>
          {!isLogin && (
            <div className="auth-modal__campo">
              <label htmlFor="nome" className="auth-modal__label">Nome completo</label>
              <input ref={primeiroInput} id="nome" name="nome" type="text" className="auth-modal__input" value={form.nome} onChange={handleChange} placeholder="Seu nome" autoComplete="name" />
            </div>
          )}
          <div className="auth-modal__campo">
            <label htmlFor="email" className="auth-modal__label">E-mail</label>
            <input ref={isLogin ? primeiroInput : null} id="email" name="email" type="email" className="auth-modal__input" value={form.email} onChange={handleChange} placeholder="seu@email.com" autoComplete="email" />
          </div>
          <div className="auth-modal__campo">
            <label htmlFor="senha" className="auth-modal__label">Senha</label>
            <input id="senha" name="senha" type="password" className="auth-modal__input" value={form.senha} onChange={handleChange} placeholder="Mínimo 6 caracteres" autoComplete={isLogin ? "current-password" : "new-password"} />
          </div>
          {erro && <p className="auth-modal__erro" role="alert">⚠️ {erro}</p>}
          <button type="submit" className="btn-primario auth-modal__submit" disabled={carregando}>
            {carregando ? "Aguarde..." : isLogin ? "Entrar" : "Criar conta"}
          </button>
        </form>
        <p className="auth-modal__trocar">
          {isLogin ? "Não tem conta?" : "Já tem conta?"}{" "}
          <button className="auth-modal__trocar-btn" onClick={() => onSwitchTipo(isLogin ? "cadastro" : "login")}>
            {isLogin ? "Cadastre-se" : "Faça login"}
          </button>
        </p>
      </div>
    </div>
  );
}