import logo from '../assets/logo-principal-creme.svg'
import { contato } from '../content'
import { Instagram, WhatsApp } from './Icones'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo convite">
        <h2>Vamos cuidar disso juntos?</h2>
        <p>Chame no WhatsApp e escolha o melhor horário.</p>
        <a className="botao" href={contato.whatsapp} target="_blank" rel="noreferrer">
          <WhatsApp /> {contato.telefone}
        </a>
      </div>
      {/* Ondas do arquivo Rodapé.svg da identidade visual */}
      <svg className="rodape-ondas" viewBox="0 390 2487 232" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#8A1212" d="M2091.24,446.56s350.75-79.57,498.52-42.22-55.21,118.54-55.21,118.54l-443.31-76.32Z" />
        <path fill="#a4cfca" d="M2131.83,441.69s302.04-50.34,378.36-16.24-17.86,76.32-17.86,76.32l-360.5-60.08Z" />
        <path fill="#9ac8c5" d="M2398.15,472.54s-460.74-120.01-876.37,5.28c-434.26,130.91-873.28,11.63-1164.76-38.14-101.87-17.4-191.68,36.11-191.68,36.11l155.89,131.53,2268.53-11.37-191.62-123.41Z" />
        <path fill="#217e84" d="M-52.25,470.92s177-56.83,451.43-42.22,683.47,202.8,1139.95,89.31c572.52-142.33,994.9-5.46,994.9-5.46l26.51,75.28-2607.91-1.62-4.87-115.29Z" />
        <path fill="#0a4d57" d="M0,528.99s207.56-138.55,836,0c618.69,136.4,1281.22-110.42,1656.33-22.73,140.76,32.91,9.74,126.66,9.74,126.66H-47.38L0,528.99Z" />
      </svg>
      <div className="rodape-base">
        <div className="conteudo rodape-grade">
          <img src={logo} width="670" height="256" loading="lazy" alt="Fabrizzio Omir, otorrinolaringologista" />
          <address>
            <a href={contato.whatsapp} target="_blank" rel="noreferrer">
              <WhatsApp /> {contato.telefone}
            </a>
            <a href={contato.instagram} target="_blank" rel="noreferrer">
              <Instagram /> {contato.instagramNome}
            </a>
          </address>
          <p>
            Dr. Fabrizzio Omir
            <br />
            {contato.crm} · {contato.rqe}
          </p>
        </div>
      </div>
    </footer>
  )
}
