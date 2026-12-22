export function Seta() {
  return (
    <svg className="seta" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  )
}

export function Check() {
  return (
    <svg className="check" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 12.5 4 4 8-9" />
    </svg>
  )
}

export function WhatsApp() {
  return (
    <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20l1.2-4.1A8.4 8.4 0 1 1 8.3 18.900z" />
      <path d="M9 8.300c-.6 3.4 3.3 7.3 6.7 6.700l.4-1.9-2.1-1-1 1c-1-.5-1.7-1.2-2.2-2.200l1-1-1-2.100z" />
    </svg>
  )
}

export function Instagram() {
  return (
    <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.7" />
      <path d="M16.6 7.400h.01" />
    </svg>
  )
}

function Rosto({ y, x1 = 38, x2 = 58 }) {
  const meio = (x1 + x2) / 2
  return (
    <>
      <circle cx={x1} cy={y} r="3.2" fill="#132322" />
      <circle cx={x2} cy={y} r="3.2" fill="#132322" />
      <path
        d={`M${meio - 5} ${y + 6}q5 6 10 0`}
        fill="none"
        stroke="#132322"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </>
  )
}

const personagens = {
  ouvido: (
    <>
      <path
        fill="#2C7778"
        d="M52 5C29 5 14 22 16 43c1 11 7 16 8 27 1 14 12 23 25 20 11-3 12-12 17-20 6-10 18-16 18-34C84 17 70 5 52 5Z"
      />
      <path
        fill="none"
        stroke="#9AC8C5"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M28 38c-1-12 9-21 22-21 13 0 21 8 21 19 0 7-3 11-6 14M42 36c1-5 5-7 9-7 5 0 8 3 8 8"
      />
      <circle cx="37" cy="51" r="4" fill="#F8F5EE" />
      <circle cx="54" cy="51" r="4" fill="#F8F5EE" />
      <path
        d="M38 62q8 9 15 0"
        fill="none"
        stroke="#F8F5EE"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </>
  ),
  nariz: (
    <>
      <path
        fill="#9AC8C5"
        d="M48 6c-9 0-12 9-14 21-3 15-23 20-23 39 0 15 14 21 24 15 5 6 21 6 26 0 10 6 24 0 24-15 0-19-20-24-23-39C60 15 57 6 48 6Z"
      />
      <ellipse cx="33" cy="72" rx="7" ry="5" fill="#2C7778" />
      <ellipse cx="63" cy="72" rx="7" ry="5" fill="#2C7778" />
      <Rosto y={46} x1={40} x2={56} />
    </>
  ),
  garganta: (
    <>
      <rect x="8" y="8" width="80" height="80" rx="34" fill="#F0B9A8" />
      <circle cx="33" cy="29" r="3.5" fill="#132322" />
      <circle cx="63" cy="29" r="3.5" fill="#132322" />
      <path fill="#8A1212" d="M24 48c0-6 4-8 10-8h28c6 0 10 2 10 8 0 18-10 30-24 30S24 66 24 48Z" />
      <path fill="#fff" d="M32 40h32v3c0 3-2 5-5 5H37c-3 0-5-2-5-5Z" />
      <path fill="#E58A7B" d="M33 69c3-7 9-9 15-9s12 2 15 9c-4 6-9 9-15 9s-11-3-15-9Z" />
    </>
  ),
}

export function Personagem({ nome }) {
  return (
    <svg className="personagem" viewBox="0 0 96 96" aria-hidden="true">
      {personagens[nome]}
    </svg>
  )
}
