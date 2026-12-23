# CreatorScale
Social media and creator marketing agency site. `frontend/` is Next.js, `backend/` is Express + MongoDB.
(No `src/pages`: Next would treat it as a second router. Routes live in `src/app`.)

## Setup (Node 20+)
    npm run install:all
    cp backend/.env.example backend/.env
    cp frontend/.env.example frontend/.env.local
    npm run dev
Site: http://localhost:3000, API: http://localhost:5000/api/health

## Database
Local MongoDB, or an Atlas free cluster URI in MONGODB_URI.

## Project features
- Responsive Next.js agency site with branded pages for services, portfolio, and contact.
- Express API with inquiry validation, rate limiting, and email delivery.
- SEO metadata plus generated `robots.txt` and `sitemap.xml` routes.

## Gmail App Password
Turn on 2-Step Verification for thecreatorscale@gmail.com, then create a password at
https://myaccount.google.com/apppasswords and put it in backend/.env only. Never commit it.

## Build and deploy
`npm run build`. Frontend: Vercel, root `frontend`, set NEXT_PUBLIC_* . Backend: Render or Railway, root `backend`,
build `npm install --include=dev && npm run build`, start `npm start`, set CLIENT_URL to the site URL and TRUST_PROXY=1.

## Not built
Admin dashboard and auth, portfolio management and project pages, analytics, social share image.
