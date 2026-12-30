# Braid Studio
## Install and run (Node 20+)
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start
## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project > import it (Next.js is detected).
3. Set NEXT_PUBLIC_SITE_URL to your live URL (needed for sitemap, robots and social tags), then redeploy.
4. In Google Search Console, add the site and submit /sitemap.xml.
## Before launch
- Add photos to /public and set their paths in src/lib/data.ts.
- Set the real Instagram and Maps links there; update business hours in components/Sections.tsx.
- Confirm prices; replace sample testimonials only with real, permitted reviews.
update 
update 
update
