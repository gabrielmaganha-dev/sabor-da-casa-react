import "./Sobre.css";

export default function Sobre() {
  const diferenciais = [
    { emoji: "🏡", titulo: "Nossa Missão", texto: "Resgatar e valorizar tradições culinárias, preservando receitas familiares e compartilhando técnicas que transformam a culinária caseira em arte." },
    { emoji: "⭐", titulo: "Nossos Diferenciais", texto: "Utilizamos apenas ingredientes naturais e frescos, sem conservantes. Nossas técnicas combinam o melhor da cozinha tradicional com inovações modernas." },
    { emoji: "👩‍🍳", titulo: "Equipe Dedicada", texto: "Nossa equipe é formada por profissionais apaixonados pela gastronomia caseira, garantindo que você receba o melhor de cada receita." },
  ];

  return (
    <section id="sobre" className="sobre" aria-labelledby="sobre-titulo">
      <div className="container">
        <h2 className="secao-titulo" id="sobre-titulo">Sobre Nós</h2>
        <p className="secao-subtitulo">
          Somos um site baseado em receitas caseiras tradicionais, trazendo o sabor autêntico para sua mesa com mais de 20 anos de experiência.
        </p>
        <div className="sobre__cards" role="list">
          {diferenciais.map((d) => (
            <article key={d.titulo} className="sobre__card" role="listitem">
              <span className="sobre__card-emoji" aria-hidden="true">{d.emoji}</span>
              <h3 className="sobre__card-titulo">{d.titulo}</h3>
              <p className="sobre__card-texto">{d.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}