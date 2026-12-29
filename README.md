# Portfolio

Personal portfolio of Keshara Ranasinghe.

Live site: https://kesharasr.vercel.app/

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui

## Run locally

```bash
npm install
npm run dev
```

The contact form sends messages with [EmailJS](https://www.emailjs.com). Create a
`.env.local` file with your keys (and add the same ones in Vercel):

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

The EmailJS template uses `{{name}}`, `{{email}}` and `{{message}}`.

All the text on the site is in `src/data/portfolio.ts`.
