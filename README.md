# Hatsun Curd — Website

A Next.js (App Router) marketing site for Hatsun Curd, in a green pasture /
nature theme with an animated SVG hero of a cow grazing on grassland, and a
lead-capture page at the end of the funnel.

## What's inside

- `app/page.js` — homepage: hero, brand story, "how it's set" process, product grid, CTA
- `app/leads/page.js` — the final "Partner With Us" page with the lead form
- `components/LeadForm.js` — client-side form with validation, states, and submit handling
- `app/api/leads/route.js` — API route that receives lead submissions (`POST /api/leads`)
- `components/PastureScene.js` — the signature animated SVG (grazing cow, rolling hills, sun)
- `tailwind.config.js` — the green pasture / clay / sunlight color and animation tokens

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The leads page is at http://localhost:3000/leads.

## Wiring up real lead storage

Right now `app/api/leads/route.js` just logs each submission to the server
console and keeps it in memory (it resets every time the server restarts).
For production, swap the `TODO` in that file for one of:

- A database write (Postgres/Supabase/PlanetScale/MongoDB, etc.)
- A CRM webhook (HubSpot, Zoho, Salesforce)
- An email notification (Resend, SendGrid, Nodemailer)
- A spreadsheet/Airtable via their API

The form itself (`components/LeadForm.js`) doesn't need to change — it already
posts JSON to `/api/leads`.

## Customizing

- Swap real product photography into the product cards in `app/page.js`
- Replace the placeholder contact details in `components/Footer.js`
- Adjust colors in `tailwind.config.js` under the `pasture`, `clay`, `sun`, and `milk` keys
