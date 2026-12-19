/** Reguli de acces pentru profesori și contul de școală. Folosite de server și de teste. */

export type ActorAcces =
  | { rol: 'admin' }
  | { rol: 'profesor'; userId: string; scoalaId: string | null; cursantIds: string[] }
  | { rol: 'scoala'; userId: string; scoalaId: string }

export type CopilAcces = {
  id: string
  scoalaId: string | null
}

export type GrupaAcces = {
  id: string
  scoalaId: string
}

export function poateVedeaCursant(actor: ActorAcces, copil: CopilAcces): boolean {
  if (actor.rol === 'admin') return true
  if (actor.rol === 'profesor') return actor.cursantIds.includes(copil.id)
  return copil.scoalaId !== null && copil.scoalaId === actor.scoalaId
}

export function poateVedeaScoala(actor: ActorAcces, scoalaId: string): boolean {
  if (actor.rol === 'admin') return true
  if (actor.rol === 'scoala') return actor.scoalaId === scoalaId
  return actor.scoalaId === scoalaId
}

export function poateMutaCopilIntreGrupe(
  actor: ActorAcces,
  copil: CopilAcces,
  grupaTinta: GrupaAcces,
): boolean {
  if (!copil.scoalaId) return false
  if (copil.scoalaId !== grupaTinta.scoalaId) return false
  if (actor.rol === 'admin') return true
  if (actor.rol === 'scoala') return actor.scoalaId === copil.scoalaId
  return false
}

export function scoalaPoateScriePlati(): boolean {
  return false
}

export function scoalaPoateCreaConturi(): boolean {
  return false
}

export function scoalaPoateAdministraScoala(): boolean {
  return false
}

export function scoalaPoateBifaLectii(): boolean {
  return false
}

export function scoalaPoateEdita(): boolean {
  return false
}

export function scoalaPoateVedeaAutodidact(): boolean {
  return false
}

/** Contactul părintelui e vizibil doar pentru copiii școlii proprii. */
export function scoalaPoateVedeaContactParinte(actor: ActorAcces, copil: CopilAcces): boolean {
  return actor.rol === 'scoala' && poateVedeaCursant(actor, copil)
}

/** Contul de școală vede administrarea, nu lecțiile și nici fișierele de proiect. */
export function scoalaPoateDeschideLectie(): boolean {
  return false
}

export function scoalaPoateDeschideProiecteProfesor(): boolean {
  return false
}

/** Contul de școală nu vede lecții bifate, titluri sau note de ședință. */
export function scoalaPoateVedeaLectiiCopil(): boolean {
  return false
}

/** Plata Autodidact e cea legată prin acces_autodidact.plata_id. Nota poate fi editată. */
export function scoalaPoateVedeaPlata(
  plata: { id: string; nota?: string | null },
  platiAutodidact: ReadonlySet<string>,
): boolean {
  if (platiAutodidact.has(plata.id)) return false
  return !(typeof plata.nota === 'string' && plata.nota.startsWith('Autodidact'))
}
