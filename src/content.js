// Textos e contatos da página. Edite aqui para atualizar o site.
const whatsapp = (texto) =>
  `https://wa.me/5585982263111?text=${encodeURIComponent(texto)}`

export const contato = {
  telefone: '(85) 98226-3111',
  whatsapp: whatsapp('Olá! Gostaria de agendar uma consulta com o Dr. Fabrizzio.'),
  whatsappCrianca: whatsapp(
    'Olá! Gostaria de agendar uma consulta para meu filho(a) com o Dr. Fabrizzio.',
  ),
  instagram: 'https://www.instagram.com/fabrizzioomir.otorrino/',
  instagramNome: '@fabrizzioomir.otorrino',
  crm: 'CRM 23999',
  rqe: 'RQE 13429',
}

export const menu = [
  { href: '#sintomas', label: 'Sintomas' },
  { href: '#criancas', label: 'Crianças' },
  { href: '#quem-sou', label: 'Quem sou' },
  { href: '#duvidas', label: 'Dúvidas' },
]

export const areas = [
  {
    id: 'ouvido',
    titulo: 'Ouvido',
    texto: 'Para escutar bem cada história.',
    sintomas: ['Dor ou infecção de repetição', 'Dificuldade para ouvir', 'Zumbido', 'Tontura'],
  },
  {
    id: 'nariz',
    titulo: 'Nariz',
    texto: 'Para respirar fundo e dormir melhor.',
    sintomas: ['Nariz sempre entupido', 'Rinite e espirros', 'Sinusite', 'Sangramento nasal'],
  },
  {
    id: 'garganta',
    titulo: 'Garganta',
    texto: 'Para falar, cantar e comer sem dor.',
    sintomas: ['Dor de garganta frequente', 'Amígdalas aumentadas', 'Rouquidão', 'Ronco'],
  },
]

export const sinaisCrianca = [
  'Ronca ou tem o sono agitado',
  'Respira pela boca',
  'Tem dor de ouvido com frequência',
  'Demora a falar ou fala pouco',
  'Pede para repetir ou aumenta a TV',
  'Vive com a garganta inflamada',
]

export const duvidas = [
  {
    pergunta: 'O que faz um otorrinolaringologista?',
    resposta:
      'É o médico que cuida do ouvido, do nariz e da garganta. Ele avalia queixas como dor de ouvido, perda auditiva, nariz entupido, ronco, rouquidão e tontura.',
  },
  {
    pergunta: 'Quando devo levar meu filho ao otorrino?',
    resposta:
      'Vale marcar uma avaliação quando a criança ronca, respira pela boca, tem infecções que sempre voltam, parece não ouvir bem ou demora a falar.',
  },
  {
    pergunta: 'Toda amígdala aumentada precisa de cirurgia?',
    resposta:
      'Não. A indicação depende dos sintomas, do exame e do histórico de cada pessoa. Muitos casos são acompanhados sem cirurgia.',
  },
  {
    pergunta: 'O que levar para a consulta?',
    resposta:
      'Leve um documento, os exames que já tiver e o nome dos remédios em uso. Para crianças, a caderneta de saúde também ajuda.',
  },
  {
    pergunta: 'Como faço para agendar?',
    resposta:
      'É só chamar no WhatsApp (85) 98226-3111. A conversa já abre com uma mensagem pronta, e a equipe responde com os horários.',
  },
]
