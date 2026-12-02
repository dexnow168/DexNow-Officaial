# DexNow Official Website — Phase 1

A bilingual (Chinese / English), responsive official information website built with React + Vite.

## Included
- Home page and project introduction
- Newsroom with featured/standard news cards
- Announcement, product update, ecosystem and technical categories
- Keyword search and date sorting
- Dedicated article pages with share action
- Documentation and community resource sections
- Mobile navigation and responsive layouts
- Chinese / English language switch

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
The production output is generated in `dist/`.

## Deploy
- **Cloudflare Pages**: connect the repository; Build command `npm run build`; Build output directory `dist`.
- **Vercel**: import the project; framework Vite; build command `npm run build`; output `dist`.
- **Netlify**: build command `npm run build`; publish directory `dist`.

## Publish news
Edit `src/posts.js`. Each article includes:
- `id`: unique URL slug
- `date`: YYYY-MM-DD
- `category`: announcement / product / ecosystem / technical
- `featured`: true or false
- `title`, `excerpt`, `body`: provide both `en` and `zh`

The current news entries are demonstration content for layout preview. Replace them with approved, accurate announcements before public launch.

## Important launch checklist
1. Replace placeholder community/documentation destinations with verified official URLs.
2. Add the real project logo and favicon if available.
3. Review all project descriptions and announcements for accuracy.
4. Add a privacy policy and terms page if analytics, forms, accounts, or other data collection are introduced.
5. Do not publish unverified contract addresses, token details, audits, launch dates, or performance claims.

## Scope
This is a static public information website. It does not include a CMS/admin dashboard, database, wallet connection, trading engine, smart contracts, token sale, or on-chain functionality. News is maintained in `src/posts.js` and requires a rebuild/redeploy after editing.
"# DexNow-Officaial" 
