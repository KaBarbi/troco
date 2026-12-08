import { useEffect, useState } from 'react'
import {
  formatMoney,
  loadLocale,
  messages,
  saveLocale,
  type Locale,
  type Messages,
} from './i18n'
import {
  formatWorkTime,
  hourlyRate,
  loadSettings,
  minutesToMoney,
  priceToMinutes,
  saveSettings,
  type Settings,
} from './lib'

const input =
  'w-full rounded-xl border border-blue/70 bg-transparent px-4 py-3 text-lg outline-none placeholder:text-blue/40 focus:border-blue focus:ring-2 focus:ring-blue/20'

function LocaleToggle({
  locale,
  onChange,
  label,
}: {
  locale: Locale
  onChange: (l: Locale) => void
  label: string
}) {
  const options: { value: Locale; text: string }[] = [
    { value: 'pt-BR', text: 'PT' },
    { value: 'en', text: 'EN' },
  ]
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-full border border-blue/50 p-0.5 text-sm"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={locale === o.value}
          onClick={() => onChange(o.value)}
          className={
            'rounded-full px-3 py-1.5 outline-none transition focus-visible:ring-2 focus-visible:ring-blue/40 ' +
            (locale === o.value ? 'bg-blue text-oat' : 'hover:bg-blue/10')
          }
        >
          {o.text}
        </button>
      ))}
    </div>
  )
}

function SettingsForm({
  initial,
  onSave,
  onCancel,
  m,
}: {
  initial: Settings | null
  onSave: (s: Settings) => void
  onCancel?: () => void
  m: Messages
}) {
  const [salary, setSalary] = useState(initial ? String(initial.salary) : '')
  const [hoursPerDay, setHoursPerDay] = useState(
    String(initial?.hoursPerDay ?? 8),
  )
  const [daysPerWeek, setDaysPerWeek] = useState(
    String(initial?.daysPerWeek ?? 5),
  )

  const parsed = {
    salary: Number(salary),
    hoursPerDay: Number(hoursPerDay),
    daysPerWeek: Number(daysPerWeek),
  }
  const valid =
    parsed.salary > 0 &&
    parsed.hoursPerDay > 0 &&
    parsed.daysPerWeek > 0 &&
    parsed.daysPerWeek <= 7

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (valid) onSave(parsed)
      }}
    >
      <label className="block space-y-2">
        <span className="text-base font-semibold">{m.salary}</span>
        <input
          className={input}
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
        <span className="block text-base leading-relaxed opacity-90">
          {m.salaryHint}
        </span>
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="block space-y-2">
          <span className="text-base font-semibold">{m.hoursPerDay}</span>
          <input
            className={input}
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(e.target.value)}
          />
        </label>
        <label className="block space-y-2">
          <span className="text-base font-semibold">{m.daysPerWeek}</span>
          <input
            className={input}
            type="number"
            min="1"
            max="7"
            step="any"
            inputMode="decimal"
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(e.target.value)}
          />
        </label>
      </div>
      <div className="flex gap-3">
        <button
          disabled={!valid}
          className="flex-1 rounded-xl bg-blue px-4 py-3 text-lg text-oat outline-none transition hover:bg-blue-deep focus-visible:ring-2 focus-visible:ring-blue/40 focus-visible:ring-offset-2 focus-visible:ring-offset-oat disabled:cursor-not-allowed disabled:opacity-40"
        >
          {m.save}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-blue/50 px-5 py-3 text-lg outline-none transition hover:border-blue hover:bg-blue/10 focus-visible:ring-2 focus-visible:ring-blue/40"
          >
            {m.cancel}
          </button>
        )}
      </div>
    </form>
  )
}

export default function App() {
  const [settings, setSettings] = useState<Settings | null>(loadSettings)
  const [locale, setLocale] = useState<Locale>(loadLocale)
  const [editing, setEditing] = useState(false)
  const [price, setPrice] = useState('')
  const [mode, setMode] = useState<'price' | 'time'>('price')
  const [daysIn, setDaysIn] = useState('')
  const [hours, setHours] = useState('')
  const [mins, setMins] = useState('')

  const m = messages[locale]
  const showForm = !settings || editing
  const minutes = settings ? priceToMinutes(Number(price) || 0, settings) : 0
  const workedMinutes =
    (Number(daysIn) || 0) * (settings?.hoursPerDay ?? 0) * 60 +
    (Number(hours) || 0) * 60 +
    (Number(mins) || 0)
  const money = settings ? minutesToMoney(workedMinutes, settings) : 0

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  function changeLocale(l: Locale) {
    saveLocale(l)
    setLocale(l)
  }

  return (
    <main className="flex min-h-dvh flex-col lg:flex-row">
      <section className="flex flex-col px-6 py-8 sm:px-12 lg:w-1/2 lg:px-20 lg:py-14">
        <header className="flex items-center justify-between gap-3">
          <h1 className="leading-none">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="troco"
              width={640}
              height={199}
              className="h-9 w-auto lg:h-11"
            />
          </h1>
          <div className="flex flex-row-reverse items-center gap-2">
            <LocaleToggle
              locale={locale}
              onChange={changeLocale}
              label={m.language}
            />
            {settings && !showForm && (
              <button
                aria-label={m.edit}
                className="inline-flex items-center gap-2 rounded-full border border-blue/50 px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-blue/40 hover:border-blue hover:bg-blue hover:text-oat sm:px-4"
                onClick={() => setEditing(true)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
                <span className="hidden sm:inline">{m.edit}</span>
              </button>
            )}
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10 lg:py-0">
          {showForm ? (
            <>
              <p className="mb-8 font-serif text-4xl leading-tight lg:text-5xl">
                {m.firstTitle}
              </p>
              <SettingsForm
                initial={settings}
                m={m}
                onCancel={settings ? () => setEditing(false) : undefined}
                onSave={(s) => {
                  saveSettings(s)
                  setSettings(s)
                  setEditing(false)
                }}
              />
            </>
          ) : (
            <div className="space-y-6">
              <div
                role="group"
                className="inline-flex rounded-full border border-blue/50 p-0.5 text-sm"
              >
                {(
                  [
                    ['price', m.modePrice],
                    ['time', m.modeTime],
                  ] as const
                ).map(([v, text]) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={mode === v}
                    onClick={() => setMode(v)}
                    className={
                      'rounded-full px-4 py-1.5 outline-none transition focus-visible:ring-2 focus-visible:ring-blue/40 ' +
                      (mode === v ? 'bg-blue text-oat' : 'hover:bg-blue/10')
                    }
                  >
                    {text}
                  </button>
                ))}
              </div>
              {mode === 'price' ? (
                <label className="block space-y-4">
                  <span className="block font-serif text-4xl leading-tight lg:text-5xl">
                    {m.priceTitle}
                  </span>
                  <input
                    autoFocus={window.matchMedia('(pointer: fine)').matches}
                    className={input + ' text-3xl'}
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    placeholder={m.pricePlaceholder}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </label>
              ) : (
                <div className="space-y-4">
                  <p className="font-serif text-4xl leading-tight lg:text-5xl">
                    {m.timeTitle}
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    <label className="block space-y-2">
                      <span className="text-base font-semibold">
                        {m.daysLabel}
                      </span>
                      <input
                        className={input + ' text-3xl'}
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="0"
                        value={daysIn}
                        onChange={(e) => setDaysIn(e.target.value)}
                      />
                    </label>
                    <label className="block space-y-2">
                      <span className="text-base font-semibold">
                        {m.hoursLabel}
                      </span>
                      <input
                        className={input + ' text-3xl'}
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="0"
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                      />
                    </label>
                    <label className="block space-y-2">
                      <span className="text-base font-semibold">
                        {m.minutesLabel}
                      </span>
                      <input
                        className={input + ' text-3xl'}
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="0"
                        value={mins}
                        onChange={(e) => setMins(e.target.value)}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <footer className="pointer-events-none hidden select-none -mb-8 pt-6 text-center text-sm opacity-70 lg:block">
          Barbi © 2027
        </footer>
      </section>

      <section className="flex flex-1 flex-col bg-blue-deep px-6 pt-14 text-center text-oat sm:px-12 lg:w-1/2 lg:flex-none lg:px-20">
        <div
          className="flex flex-1 flex-col items-center justify-center pb-10"
          aria-live="polite"
        >
          {settings && !showForm ? (
            <>
              <p className="text-xl opacity-80 sm:text-2xl">
                {mode === 'price' ? m.thatIs : m.youEarn}
              </p>
              <p className="mt-3 text-balance break-words font-serif text-6xl italic leading-[1.05] sm:text-7xl lg:text-8xl">
                {mode === 'price'
                  ? formatWorkTime(minutes, settings.hoursPerDay, m)
                  : formatMoney(money, locale)}
              </p>
              <p className="mt-3 text-xl opacity-80 sm:text-2xl">
                {mode === 'price' ? m.ofWork : m.inThatTime}
              </p>
              <p className="mt-12 text-lg opacity-70 sm:text-xl">
                {m.hourWorth(formatMoney(hourlyRate(settings), locale))}
              </p>
            </>
          ) : (
            <p className="max-w-sm text-balance font-serif text-4xl italic leading-snug opacity-90 sm:text-5xl">
              {m.tagline}
            </p>
          )}
        </div>

        <footer className="pointer-events-none select-none py-6 text-center text-sm opacity-70 lg:hidden">
          Barbi © 2027
        </footer>
      </section>
    </main>
  )
}
