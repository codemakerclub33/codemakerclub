/** Data calendaristică (YYYY-MM-DD) în fusul Europe/Bucharest, nu UTC. */
export function ziBucurestiISO(moment: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(moment)
}
