import { areas } from '../content'
import { Check, Personagem } from './Icones'

export default function Sintomas() {
  return (
    <section id="sintomas" className="painel sintomas">
      <div className="conteudo">
        <div className="abertura">
          <h2>
            O que está <mark>incomodando</mark> por aí?
          </h2>
          <p>Estes são alguns dos sinais que merecem uma conversa com o otorrino.</p>
        </div>
        <div className="areas">
          {areas.map((area) => (
            <article key={area.id} className={`area area-${area.id}`}>
              <Personagem nome={area.id} />
              <h3>{area.titulo}</h3>
              <p>{area.texto}</p>
              <ul>
                {area.sintomas.map((s) => (
                  <li key={s}>
                    <Check />
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
