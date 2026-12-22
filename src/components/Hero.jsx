import foto from '../assets/dr-fabrizzio-hero.webp'
import { contato } from '../content'
import { Personagem, Seta } from './Icones'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="conteudo hero-grade">
        <div className="hero-texto">
          <p className="registro">
            <span>Dr. Fabrizzio Omir</span>
            <span>{contato.crm}</span>
            <span>{contato.rqe}</span>
          </p>
          <h1>
            Ouvir, respirar e falar bem, com <mark>muito carinho</mark>
          </h1>
          <p className="chamada">
            Otorrinolaringologia para crianças e adultos, com escuta atenta e explicações que toda a
            família entende.
          </p>
          <div className="acoes">
            <a className="botao" href={contato.whatsapp} target="_blank" rel="noreferrer">
              Agendar consulta
              <span className="botao-seta">
                <Seta />
              </span>
            </a>
            <a className="link" href="#sintomas">
              Ver sintomas
            </a>
          </div>
        </div>

        <div className="hero-foto">
          <div className="onda onda-3" />
          <div className="onda onda-2" />
          <div className="onda onda-1" />
          <div className="bolha-vermelha" />
          <div className="bolha" />
          <img src={foto} width="990" height="1066" alt="Dr. Fabrizzio Omir sorrindo" fetchPriority="high" />
          <span className="etiqueta etiqueta-ouvido">
            <Personagem nome="ouvido" /> Ouvido
          </span>
          <span className="etiqueta etiqueta-nariz">
            <Personagem nome="nariz" /> Nariz
          </span>
          <span className="etiqueta etiqueta-garganta">
            <Personagem nome="garganta" /> Garganta
          </span>
        </div>
      </div>
    </section>
  )
}
