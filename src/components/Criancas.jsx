import { contato, sinaisCrianca } from '../content'
import { Check, Personagem, Seta } from './Icones'

export default function Criancas() {
  return (
    <section id="criancas" className="criancas">
      <div className="conteudo criancas-grade">
        <div>
          <h2>Seu filho dá sinais. A gente ajuda a entender.</h2>
          <p>
            Nem sempre a criança sabe dizer o que sente. Se algo desta lista parece familiar, uma
            avaliação ajuda a descobrir a causa e o melhor cuidado.
          </p>
          <a className="botao botao-claro" href={contato.whatsappCrianca} target="_blank" rel="noreferrer">
            Avaliar meu filho
            <span className="botao-seta">
              <Seta />
            </span>
          </a>
          <div className="turma">
            <Personagem nome="ouvido" />
            <Personagem nome="nariz" />
            <Personagem nome="garganta" />
          </div>
        </div>
        <ul className="sinais">
          {sinaisCrianca.map((s) => (
            <li key={s}>
              <Check />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
