/** Every language file must provide all of these keys. */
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
  /** ISO 4217 currency code used to format money, e.g. BRL or USD. */
  currency: string
  modePrice: string
  modeTime: string
  timeTitle: string
  daysLabel: string
  hoursLabel: string
  minutesLabel: string
  youEarn: string
  inThatTime: string
}
