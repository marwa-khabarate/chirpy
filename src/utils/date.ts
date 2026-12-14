const formatter = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' })

const secondsPerMinute = 60
const secondsPerHour = 60 * secondsPerMinute
const secondsPerDay = 24 * secondsPerHour

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const seconds = (Date.parse(iso) - now.getTime()) / 1000

  if (!Number.isFinite(seconds)) return 'Date inconnue'

  const elapsed = Math.abs(seconds)

  if (elapsed < secondsPerMinute) return 'à l’instant'
  if (elapsed < secondsPerHour) return formatter.format(Math.trunc(seconds / secondsPerMinute), 'minute')
  if (elapsed < secondsPerDay) return formatter.format(Math.trunc(seconds / secondsPerHour), 'hour')

  return formatter.format(Math.trunc(seconds / secondsPerDay), 'day')
}
