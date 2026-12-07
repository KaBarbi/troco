# troco

Before you buy something, see what it really costs: your time.

Type a price and troco tells you how many days, hours and minutes you need to work to pay for it.

## How it works

1. Enter your monthly net salary (what lands in your account), your hours per day and your days per week.
2. Type the price of anything.
3. See the result right away.

The math is simple:

```
hourly rate = salary ÷ (hours per day × days per week × 52 ÷ 12)
work time   = price ÷ hourly rate
```

A "day" in the result is one of your own work days, based on your hours per day.

## Your data stays with you

There is no login, server or database. Your settings and language are saved in your browser (localStorage), so you don't have to type them again.

## Languages

Portuguese (default) and English. Texts live in `src/locales/`, one file per language, so they are easy to edit.

## Run it

```bash
npm install
npm run dev
```

Other commands:

- `npm run build` creates the production build.
- `npm run lint` checks the code.
- `npm run format` formats the code with Prettier.

## Built with

Vite, React, TypeScript and Tailwind CSS.

---

Built by [Kaue Barbi](https://kabarbi.vercel.app)
