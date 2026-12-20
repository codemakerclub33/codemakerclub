/** Reguli de acces la contul de părinte. Folosite de server și de teste. */

export function profesorPoateFolosiParinte(opts: {
  rol: string
  copiiParinteIds: string[]
  copiiProfesorIds: string[]
}): boolean {
  if (opts.rol === 'admin') return true
  if (opts.rol !== 'profesor') return false
  if (opts.copiiParinteIds.length === 0) return true
  const ai = new Set(opts.copiiProfesorIds)
  return opts.copiiParinteIds.every(id => ai.has(id))
}

export function mesajParinteAltuia(): string {
  return 'Acest email de părinte este deja folosit pentru copii care nu sunt ai tăi. Cere adminului să actualizeze fișa.'
}

export function mesajResetParinteAltuia(): string {
  return 'Părintele are copii care nu sunt ai tăi. Doar adminul poate reseta parola.'
}
