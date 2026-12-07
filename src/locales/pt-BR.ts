import type { Messages } from './types'

export const ptBR: Messages = {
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
}
