import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Apresentação do Sabor da Casa">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__conteudo">
          <span className="hero__badge">🏡 Tradição desde 2004</span>
          <h1 className="hero__titulo">
            Bem-vindo ao<br />
            <em>Sabor da Casa</em>
          </h1>
          <p className="hero__descricao">
            Diversos tipos de variedades de receitas caseiras tradicionais,
            trazendo o sabor autêntico para sua mesa com amor e ingredientes frescos.
          </p>
          <div className="hero__acoes">
            <a href="#menu" className="btn-primario">Ver Receitas</a>
            <a href="#sobre" className="btn-outline">Sobre Nós</a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__circulo">🍰</div>
          <div className="hero__detalhe hero__detalhe--1">🍓</div>
          <div className="hero__detalhe hero__detalhe--2">🍫</div>
          <div className="hero__detalhe hero__detalhe--3">🍋</div>
        </div>
      </div>
    </section>
  );
}