/**
 * Helperi puri (fără localStorage) — folosiți de mock și de Supabase actions.
 */

export function genereazaUsername(prenume: string, nume: string): string {
  const p = prenume
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '')
  const n = nume
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '')
  return `${p}.${n.charAt(0) || 'x'}`
}

/** Număr aleator criptografic în [0, max). */
function aleator(max: number): number {
  const buf = new Uint32Array(1)
  const limita = Math.floor(0x100000000 / max) * max // evită bias de modulo
  do {
    crypto.getRandomValues(buf)
  } while (buf[0] >= limita)
  return buf[0] % max
}

export function genereazaPin(len = 4): string {
  let s = ''
  for (let i = 0; i < len; i++) s += aleator(10).toString()
  return s
}

export function genereazaParola(len = 8): string {
  const chars = 'abcdefghijkmnpqrstuvwxyz23456789'
  let s = ''
  for (let i = 0; i < len; i++) s += chars[aleator(chars.length)]
  return s
}

/** Parolă Auth a elevului, independentă de PIN (min. 6 caractere). */
export function genereazaSecretAuthElev(): string {
  return `ckp-${genereazaParola(24)}`
}

export function pinEgal(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** Număr românesc pentru wa.me: doar cifre, cu prefix 40 (07xx, +407xx, 00407xx, 7xx). */
export function numarWhatsApp(telefon: string | null | undefined): string {
  let cifre = (telefon ?? '').replace(/\D/g, '')
  if (cifre.startsWith('00')) cifre = cifre.slice(2)
  if (cifre.startsWith('40')) return cifre
  if (cifre.startsWith('0')) return `4${cifre}`
  return cifre ? `40${cifre}` : ''
}

const SITE_LOGIN_URL = 'https://codemakerclub.ro/login'
const SITE_TERMENI_URL = 'https://codemakerclub.ro/termeni'

export function mesajWhatsAppLogin(opts: {
  prenume: string
  username: string
  pin: string
  email_parinte: string
  parola_parinte: string
}): string {
  return [
    `Bună ziua și bine ați venit la Code Maker Club!`,
    `Iată conturile pentru ${opts.prenume}:`,
    ``,
    `*Cont părinte*`,
    `Email: ${opts.email_parinte}`,
    `Parolă: ${opts.parola_parinte}`,
    ``,
    `*Cont elev*`,
    `Username: ${opts.username}`,
    `PIN: ${opts.pin}`,
    ``,
    `Intrați aici: ${SITE_LOGIN_URL}`,
    `Termeni și condiții: ${SITE_TERMENI_URL}`,
    ``,
    `Mulțumim și mult succes!`,
    `Echipa Code Maker Club`,
  ].join('\n')
}

export function destinateDupaLogin(rol: 'admin' | 'profesor' | 'parinte' | 'elev' | 'scoala'): string {
  if (rol === 'admin' || rol === 'profesor' || rol === 'scoala') return '/admin'
  if (rol === 'parinte') return '/parinte'
  return '/invata'
}
