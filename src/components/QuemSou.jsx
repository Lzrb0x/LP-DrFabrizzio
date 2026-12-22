import foto from '../assets/dr-fabrizzio-consultorio.webp'
import { contato } from '../content'
import { Instagram } from './Icones'

export default function QuemSou() {
  return (
    <section id="quem-sou" className="quem-sou">
      <div className="conteudo quem-grade">
        <div className="quem-foto">
          <img
            src={foto}
            width="960"
            height="1200"
            loading="lazy"
            alt="Dr. Fabrizzio Omir de braços cruzados em seu consultório"
          />
        </div>
        <div>
          <h2>
            Oi, eu sou o <mark>Dr. Fabrizzio</mark>
          </h2>
          <p>
            Sou médico otorrinolaringologista e cuido de ouvido, nariz e garganta em todas as fases da
            vida.
          </p>
          <p>
            Na consulta, gosto de ouvir com calma, examinar com cuidado e explicar cada passo em
            palavras simples, para os pequenos e para os grandes.
          </p>
          <dl className="credenciais">
            <div>
              <dt>Registro médico</dt>
              <dd>{contato.crm}</dd>
            </div>
            <div>
              <dt>Especialista em otorrino</dt>
              <dd>{contato.rqe}</dd>
            </div>
          </dl>
          <a className="link link-icone" href={contato.instagram} target="_blank" rel="noreferrer">
            <Instagram /> {contato.instagramNome}
          </a>
        </div>
      </div>
    </section>
  )
}
