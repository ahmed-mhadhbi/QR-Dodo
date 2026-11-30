# DODO Production — Contact page

A standalone, responsive French contact page for **https://dodo-prod.com/**. Built with HTML, CSS and a small JavaScript bundle. Includes the existing DODO logo and production imagery, phone and email links, Google Maps directions, social links, a downloadable vCard, native sharing with a clipboard fallback, and a QR download dialog.

## Local preview

```powershell
cd D:\Kairo\BoiteProd\QR-Page
npm install
npm run dev
```

Open http://localhost:4173. Editing the HTML, CSS, JavaScript or business configuration rebuilds the output; refresh the browser to see changes.

```powershell
npm run build
npm run preview
```

The production output is `dist/`. All images, fonts and scripts are served locally; the page makes no third-party requests until someone opens an external link.

## Business details

Edit `business.json` and run `npm run build`. The build updates the page links, metadata, contact card, structured data, sitemap and QR files together.

- Domain confirmed by the owner: `dodo-prod.com` (OVHcloud).
- Telephone from the existing site: `+216 58 147 223`. Its old `tel:` link used a different number; this page uses the displayed Tunisian number.
- **Email copied from the existing site: `hello@prod.co`. Confirm this inbox before launch.** A purchased domain does not automatically create an email account. Replace it in `business.json` if your actual business email differs.
- Address, Instagram, Facebook and YouTube copied from the existing project. TikTok was omitted because the original link was only `#`.
- Portfolio links retain `https://prod-company-site.vercel.app/` and its service pages.

## Deploy on Vercel

1. Import this project into Vercel. If the repository contains both projects, set **Root Directory** to `QR-Page`.
2. Use framework preset **Other**, build command `npm run build`, and output directory `dist`. `vercel.json` includes the build settings.
3. Deploy, then add `dodo-prod.com` in the project's **Settings → Domains**. Optionally add `www.dodo-prod.com` and redirect it to the root domain.
4. In OVHcloud's DNS zone for `dodo-prod.com`, enter the exact records Vercel shows for this project. Keep existing email MX/TXT records. You can keep OVHcloud as your registrar and DNS provider.
5. Wait until Vercel confirms the domain and HTTPS are active. Open `https://dodo-prod.com/` on a phone and scan the QR before printing it.

Use the project-specific values from Vercel rather than copying a generic DNS IP or CNAME from an old tutorial. Official guide: https://vercel.com/docs/domains/working-with-domains/add-a-domain

Deploying this project to the root domain makes the contact page the homepage of `dodo-prod.com`. The portfolio remains available at its existing Vercel URL. Hosting the contact page at a different path or subdomain requires updating `siteUrl` and rebuilding the QR before printing.

## QR assets

- `public/qr/dodo-production.svg` — vector, best for print.
- `public/qr/dodo-production.png` — 2048 × 2048 PNG.
- `public/qr/destination.txt` — the encoded destination.

Both files encode **https://dodo-prod.com/** with error correction Q and a four-module white quiet zone. Do not crop the white border. The site serves identical copies under `/qr/`.

```powershell
npm run qr
```

This regenerates the standalone QR files from `business.json`; `npm run build` regenerates them and copies them into the deployable site. The QR code has no subscription or third-party redirect dependency. It begins opening this contact page once the domain points to the deployed project.

## Assets

Logo and production photos are reused from the supplied `prod-company-site` project. Geist font is self-hosted; its SIL Open Font License is included at `public/assets/Geist-OFL.txt`.
