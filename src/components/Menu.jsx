import { useState } from "react";
import "./Menu.css";

const receitas = [
  { id: 1, nome: "Torta de Morango", categoria: "doce", imagem: "https://sabor-da-casa-six.vercel.app/imagens/bolomorango.jpg", descricao: "Uma base de massa doce crocante, forrada com creme de confeiteiro infusionado com baunilha natural. Por cima, morangos frescos finalizados com leve geleia de brilho.", tempo: "60 min", porcoes: "8" },
  { id: 2, nome: "Bolo de Chocolate", categoria: "doce", imagem: "https://sabor-da-casa-six.vercel.app/imagens/Bolo.jpg", descricao: "Massa fofinha de cacau alcalino, recheada com ganache cremoso e coberta com calda brilhante. Cada garfada é uma explosão de chocolate.", tempo: "90 min", porcoes: "10" },
  { id: 3, nome: "Torta de Frango", categoria: "salgado", imagem: "https://sabor-da-casa-six.vercel.app/imagens/torta.png", descricao: "Massa podre crocante e amanteigada recheada com frango desfiado temperado com ervas frescas e muito requeijão cremoso.", tempo: "75 min", porcoes: "8" },
  { id: 4, nome: "Torta de Limão", categoria: "sobremesa", imagem: "https://sabor-da-casa-six.vercel.app/imagens/tortalimao.png", descricao: "Base de massa frolla crocante, creme de limão aveludado e merengue suíço dourado no maçarico. O equilíbrio perfeito entre doce e cítrico.", tempo: "80 min", porcoes: "8" },
  { id: 5, nome: "Pudim", categoria: "sobremesa", imagem: "https://sabor-da-casa-six.vercel.app/imagens/pudim.jpg", descricao: "Feito com leite condensado e ovos frescos, cozinhado em banho-maria para cremosidade perfeita. Finalizado com calda de caramelo brilhante.", tempo: "50 min", porcoes: "6" },
];

const categorias = [
  { valor: "todas", label: "Todas", emoji: "🍽️" },
  { valor: "doce", label: "Doces", emoji: "🍰" },
  { valor: "salgado", label: "Salgados", emoji: "🥧" },
  { valor: "sobremesa", label: "Sobremesas", emoji: "🍮" },
];

export default function Menu() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("todas");

  const receitasFiltradas = categoriaAtiva === "todas"
    ? receitas
    : receitas.filter((r) => r.categoria === categoriaAtiva);

  return (
    <section id="menu" className="menu" aria-labelledby="menu-titulo">
      <div className="container">
        <h2 className="secao-titulo" id="menu-titulo">Nossas Receitas</h2>
        <p className="secao-subtitulo">Pratos preparados com amor e ingredientes selecionados</p>
        <div className="menu__filtros" role="group" aria-label="Filtrar receitas por categoria">
          {categorias.map((cat) => (
            <button
              key={cat.valor}
              className={`menu__filtro-btn ${categoriaAtiva === cat.valor ? "menu__filtro-btn--ativo" : ""}`}
              onClick={() => setCategoriaAtiva(cat.valor)}
              aria-pressed={categoriaAtiva === cat.valor}
            >
              <span aria-hidden="true">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
        <p className="menu__contagem" aria-live="polite">
          {receitasFiltradas.length} {receitasFiltradas.length === 1 ? "receita encontrada" : "receitas encontradas"}
        </p>
        <ul className="menu__grid" role="list">
          {receitasFiltradas.map((receita) => (
            <li key={receita.id} className="menu__card">
              <div className="menu__card-img-wrapper">
                <img src={receita.imagem} alt={`Foto de ${receita.nome}`} className="menu__card-img" loading="lazy" />
                <span className={`menu__card-badge menu__card-badge--${receita.categoria}`}>{receita.categoria}</span>
              </div>
              <div className="menu__card-corpo">
                <h3 className="menu__card-titulo">{receita.nome}</h3>
                <p className="menu__card-desc">{receita.descricao}</p>
                <div className="menu__card-info">
                  <span>⏱️ {receita.tempo}</span>
                  <span>👥 {receita.porcoes} porções</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}