import { useState } from 'react'
import logo from '../assets/logo-horizontal-verde.svg'
import { contato, menu } from '../content'

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)

  return (
    <header className="topo" onKeyDown={(e) => e.key === 'Escape' && fechar()}>
      <div className="topo-barra">
        <a href="#inicio" className="topo-logo" onClick={fechar}>
          <img src={logo} width="564" height="100" alt="Dr. Fabrizzio Omir, otorrinolaringologista" />
        </a>
        <button
          type="button"
          className="topo-botao"
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto(!aberto)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={aberto ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>
        <nav id="menu" className={aberto ? 'aberto' : ''} aria-label="Principal">
          {menu.map((item) => (
            <a key={item.href} href={item.href} onClick={fechar}>
              {item.label}
            </a>
          ))}
          <a className="botao botao-menor" href={contato.whatsapp} target="_blank" rel="noreferrer">
            Agendar consulta
          </a>
        </nav>
      </div>
    </header>
  )
}
