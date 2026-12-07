import { en } from './locales/en'
import { ptBR } from './locales/pt-BR'
import type { Messages } from './locales/types'

export type { Messages }
export type Locale = 'pt-BR' | 'en'

export const LOCALE_KEY = 'troco:locale'
export const DEFAULT_LOCALE: Locale = 'pt-BR'

/** To edit a text, change it in src/locales/<language>.ts. */
export const messages: Record<Locale, Messages> = {
  'pt-BR': ptBR,
  en,
}

export function loadLocale(): Locale {
  const v = localStorage.getItem(LOCALE_KEY)
  return v === 'en' || v === 'pt-BR' ? v : DEFAULT_LOCALE
}

export function saveLocale(l: Locale) {
  localStorage.setItem(LOCALE_KEY, l)
}

export function formatMoney(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: messages[locale].currency,
  }).format(value)
}
