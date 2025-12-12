# Production-Ready Internationalized Web App 🌍

Live: https://production-i18n-qa91xzzd9-blessynookathati-7810s-projects.vercel.app

## Overview
Next.js + i18next app demonstrating:
- Multi-language support: English, Spanish, Arabic (RTL), Japanese.
- Locale routing: /en, /es, /ar, /ja
- Lazy-loaded translations (namespaces: common, product, validation)
- Language switcher with persistence (localStorage) and auto-detect on first visit
- Intl-based date/number/currency/relative-time formatting
- RTL layout support (dir toggles and mirrored icons)
- SEO: hreflang, html lang/dir set dynamically
- Deployed to Vercel

## How to test
1. Visit: /en, /es, /ar, /ja
2. Use language dropdown to switch (persists across sessions)
3. Product page: /en/product etc. (translation JSONs are lazy-loaded)
4. Verify RTL: open /ar and check `<html dir="rtl">`

## Commands used
- Dev: `npm run dev`
- Build: `npm run build`
- Deploy: `vercel --prod`

