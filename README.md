# Shubh Medicos

Informational website (no e-commerce) for Shubh Medicos pharmacy, Meerut. Built with Next.js 15 (App Router).

## Updating the medicine list
Replace `data/ItemList.xls` with the new export (same name; `.xlsx` / `.csv` also work) and redeploy
(`git push` -> Vercel rebuilds automatically). Columns are matched by header name:
`Description`, `Packing`, `Company`, `S.Rate` (shown as MRP). Stock/Unit are ignored.

## Develop
    npm install
    npm run dev

## Deploy
Import the repo in Vercel - no configuration needed.

Shop details (address, phone, hours) live in `lib/site.ts`.
