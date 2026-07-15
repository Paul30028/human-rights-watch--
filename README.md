# PawHope Global — International Pet Rescue

A public-facing website for **PawHope Global**, an international pet rescue organization that accepts donations from supporters worldwide.

Transformed from the previous Human Rights Watch replica template into a warm, donor-ready rescue experience.

## Features

- **Homepage** — hero, latest rescues, how we help, spotlight stories, impact reports, videos, CTAs
- **Global donate page** (`/donate`)
  - One-time & monthly gifts
  - 10 currencies (USD, EUR, GBP, CNY, JPY, AUD, CAD, INR, BRL, KRW)
  - Payment method UI: Card, PayPal, Apple Pay, Google Pay
  - Impact messaging by gift size
  - Donor email, country, anonymous option
- **Search** across rescue stories and programs
- Multi-language bar (UI labels) for a worldwide audience

> **Payment note:** The donate form is a complete front-end demo. Wire Stripe Checkout / Payment Intents or PayPal in `client/src/pages/Donate.tsx` to process live payments.

## Stack

- React 19 + Vite + Tailwind 4 + shadcn/ui + Wouter
- Static frontend with optional Express static server

## Develop

```bash
pnpm install
pnpm dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

```bash
pnpm build
pnpm start
```

## Brand

- **Name:** PawHope Global
- **Primary:** deep forest green (`#0f4c3a` / `#0d6e5f`)
- **Donate accent:** warm orange (`#e85c00`)
- **Fonts:** Fraunces (headings) + DM Sans (body)

## License

MIT
