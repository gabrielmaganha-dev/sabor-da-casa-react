import "./Contato.css";

const infos = [
  { emoji: "📞", titulo: "Telefone", texto: "(11) 98765-4321", href: "tel:+5511987654321" },
  { emoji: "📧", titulo: "E-mail", texto: "contato@sabordacasa.com.br", href: "mailto:contato@sabordacasa.com.br" },
  { emoji: "📍", titulo: "Endereço", texto: "Rua das Receitas, 123 — São Paulo, SP" },
  { emoji: "🕐", titulo: "Horário", texto: "Seg-Sex: 8h às 18h | Sáb: 9h às 16h" },
];

export default function Contato() {
  return (
    <section id="contato" className="contato" aria-labelledby="contato-titulo">
      <div className="container">
        <h2 className="secao-titulo" id="contato-titulo">Entre em Contato</h2>
        <p className="secao-subtitulo">Estamos aqui para te ajudar com qualquer dúvida</p>
        <ul className="contato__grid" role="list">
          {infos.map((info) => (
            <li key={info.titulo} className="contato__card">
              <span className="contato__emoji" aria-hidden="true">{info.emoji}</span>
              <h3 className="contato__titulo">{info.titulo}</h3>
              {info.href ? (
                <a href={info.href} className="contato__texto contato__link">{info.texto}</a>
              ) : (
                <p className="contato__texto">{info.texto}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}