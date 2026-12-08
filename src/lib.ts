import type { Messages } from './i18n'

export type Settings = {
  salary: number // monthly net
  hoursPerDay: number
  daysPerWeek: number
}

export const STORAGE_KEY = 'troco:settings'

export function hourlyRate(s: Settings): number {
  const hoursPerMonth = (s.hoursPerDay * s.daysPerWeek * 52) / 12
  return hoursPerMonth > 0 ? s.salary / hoursPerMonth : 0
}

/** Work time needed to pay `price`, in minutes. */
export function priceToMinutes(price: number, s: Settings): number {
  const rate = hourlyRate(s)
  return rate > 0 ? Math.round((price / rate) * 60) : 0
}

/** Money earned by working `minutes`. */
export function minutesToMoney(minutes: number, s: Settings): number {
  return (hourlyRate(s) * minutes) / 60
}

/** Formats minutes as work days, hours and minutes. */
export function formatWorkTime(
  totalMinutes: number,
  hoursPerDay: number,
  m: Messages,
): string {
  if (totalMinutes <= 0) return `0 ${m.minuteUnit}`
  const minutesPerDay = hoursPerDay * 60
  const days = Math.floor(totalMinutes / minutesPerDay)
  const rest = totalMinutes - days * minutesPerDay
  const hours = Math.floor(rest / 60)
  const minutes = Math.round(rest - hours * 60)
  const parts: string[] = []
  if (days) parts.push(`${days} ${days === 1 ? m.day : m.days}`)
  if (hours) parts.push(`${hours} ${m.hourUnit}`)
  if (minutes) parts.push(`${minutes} ${m.minuteUnit}`)
  return parts.join(' ')
}

export function loadSettings(): Settings | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const s = JSON.parse(raw) as Settings
    return s.salary > 0 && s.hoursPerDay > 0 && s.daysPerWeek > 0 ? s : null
  } catch {
    return null
  }
}

export function saveSettings(s: Settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
}
