import "./Depoimentos.css";

const depoimentos = [
  { nome: "Maria Silva", texto: "Cada receita que preparo é perfeita! A qualidade dos ingredientes e as instruções claras fazem toda diferença. Minha família adora!", avatar: "M" },
  { nome: "João Santos", texto: "Descobri o Sabor da Casa e virou meu destino certo para receitas. Os bolos saem sempre lindos e deliciosos!", avatar: "J" },
  { nome: "Ana Costa", texto: "A torta de morango virou a estrela da minha mesa. Meus convidados sempre pedem a receita! Recomendo muito!", avatar: "A" },
];

export default function Depoimentos() {
  return (
    <section className="depoimentos" aria-labelledby="depoimentos-titulo">
      <div className="container">
        <h2 className="secao-titulo" id="depoimentos-titulo">O que Nossos Clientes Dizem</h2>
        <ul className="depoimentos__grid" role="list">
          {depoimentos.map((d) => (
            <li key={d.nome} className="depoimentos__card">
              <blockquote className="depoimentos__quote">
                <p>"{d.texto}"</p>
                <footer className="depoimentos__autor">
                  <span className="depoimentos__avatar" aria-hidden="true">{d.avatar}</span>
                  <cite>{d.nome}</cite>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}