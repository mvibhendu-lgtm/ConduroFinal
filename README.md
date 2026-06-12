# Conduro — Dynamic Site + Admin + SEO

## Features
- Next.js 14 + TypeScript + Tailwind
- Framer Motion animations
- next-seo + next-sitemap for SEO
- /admin panel with Supabase magic-link auth
- SEO controls in admin to edit meta title/desc
- Your uploaded HTML files preserved in /public for reference

## Deploy
1. Upload this folder to GitHub
2. Import to Vercel
3. Add env vars: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SITE_URL
4. Deploy

## SEO
- robots.txt auto-generated from next-sitemap
- sitemap.xml auto-generated on build
- Edit meta in /admin → saves to Supabase `seo_settings` table

## Next
Create Supabase table:
```sql
create table seo_settings (id int primary key, title text, description text);
insert into seo_settings values (1, 'Conduro', 'Automate client operations');
```
