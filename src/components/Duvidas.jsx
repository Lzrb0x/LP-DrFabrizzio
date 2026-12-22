import logo from '../assets/logo-vertical-creme.svg'
import { duvidas } from '../content'

export default function Duvidas() {
  return (
    <section id="duvidas" className="painel duvidas">
      <div className="conteudo duvidas-grade">
        <div className="abertura">
          <h2>
            Ficou com <mark>dúvida</mark>?
          </h2>
          <p>As perguntas mais comuns antes da primeira consulta.</p>
          <div className="selo">
            <img src={logo} width="408" height="313" loading="lazy" alt="" />
          </div>
        </div>
        <div className="perguntas">
          {duvidas.map((d, i) => (
            <details key={d.pergunta} name="duvidas" open={i === 0}>
              <summary>
                {d.pergunta}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 6v12M6 12h12" />
                </svg>
              </summary>
              <p>{d.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
