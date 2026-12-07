import type { Messages } from './types'

export const en: Messages = {
  salary: 'Monthly net salary',
  salaryHint:
    'Use what lands in your account each month, after deductions. Numbers only, like 2000 or 2000.50.',
  hoursPerDay: 'Hours per day',
  daysPerWeek: 'Days per week',
  save: 'Save',
  cancel: 'Cancel',
  firstTitle: 'First, tell me about your work.',
  priceTitle: 'How much it cost?',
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
}
