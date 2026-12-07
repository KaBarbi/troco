export type Locale = 'pt-BR' | 'en'

export const LOCALE_KEY = 'troco:locale'
export const DEFAULT_LOCALE: Locale = 'pt-BR'

export type Messages = {
  salary: string
  salaryHint: string
  hoursPerDay: string
  daysPerWeek: string
  save: string
  cancel: string
  firstTitle: string
  priceTitle: string
  pricePlaceholder: string
  thatIs: string
  ofWork: string
  hourWorth: (value: string) => string
  tagline: string
  edit: string
  language: string
  day: string
  days: string
  hourUnit: string
  minuteUnit: string
  currency: string
}

export const messages: Record<Locale, Messages> = {
  'pt-BR': {
    salary: 'Salário líquido mensal',
    salaryHint:
      'Use o valor que cai na sua conta todo mês, já com os descontos. Digite só números, como 2000 ou 2000,50.',
    hoursPerDay: 'Horas por dia',
    daysPerWeek: 'Dias por semana',
    save: 'Salvar',
    cancel: 'Cancelar',
    firstTitle: 'Primeiro, conte sobre o seu trabalho.',
    priceTitle: 'Quanto custa?',
    pricePlaceholder: '0,00',
    thatIs: 'Isso equivale a',
    ofWork: 'de trabalho',
    hourWorth: (v) => `Sua hora vale ${v}`,
    tagline: 'Tudo o que você compra custa tempo da sua vida, não só dinheiro.',
    edit: 'Editar configurações',
    language: 'Idioma',
    day: 'dia',
    days: 'dias',
    hourUnit: 'h',
    minuteUnit: 'min',
    currency: 'BRL',
  },
  en: {
    salary: 'Monthly net salary',
    salaryHint:
      'Use what lands in your account each month, after deductions. Numbers only, like 2000 or 2000.50.',
    hoursPerDay: 'Hours per day',
    daysPerWeek: 'Days per week',
    save: 'Save',
    cancel: 'Cancel',
    firstTitle: 'First, tell me about your work.',
    priceTitle: 'How much does it cost?',
    pricePlaceholder: '0.00',
    thatIs: 'That is',
    ofWork: 'of your work',
    hourWorth: (v) => `Your hour is worth ${v}`,
    tagline: 'Everything you buy costs a piece of your time, not only money.',
    edit: 'Edit settings',
    language: 'Language',
    day: 'day',
    days: 'days',
    hourUnit: 'h',
    minuteUnit: 'min',
    currency: 'USD',
  },
}

export function loadLocale(): Locale {
  const v = localStorage.getItem(LOCALE_KEY)
  return v === 'en' || v === 'pt-BR' ? v : DEFAULT_LOCALE
}

export function saveLocale(l: Locale) {
  localStorage.setItem(LOCALE_KEY, l)
}

export function formatMoney(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: messages[locale].currency }).format(value)
}
