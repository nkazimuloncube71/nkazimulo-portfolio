This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact form email delivery

The contact form sends submissions through the server-side Resend API. Copy
`.env.example` to `.env.local` and set:

- `RESEND_API_KEY` to a Resend API key.
- `CONTACT_TO_EMAIL` to one or more inboxes (separate addresses with commas).
- `CONTACT_FROM_EMAIL` to a sender address verified with Resend.

Set the same variables in the production hosting environment. Keep the API key
server-side; do not use a `NEXT_PUBLIC_` prefix or commit `.env.local`.

The local `.env.local` already has the selected recipient. To enable delivery:

1. Create a Resend account and generate an API key.
2. Verify a sender domain/address in Resend.
3. Add the API key to `RESEND_API_KEY` and the verified sender (for example,
   `Portfolio <hello@your-verified-domain.com>`) to `CONTACT_FROM_EMAIL`.
4. Restart the Next.js dev server so it reloads the environment file.

The API responds with a setup error until the API key and verified sender are
configured. Do not send a real test message until both are set.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
