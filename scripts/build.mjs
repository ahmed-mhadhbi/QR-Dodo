import { readFile, writeFile, mkdir, cp } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { build } from "esbuild";
import { generateQR } from "./generate-qr.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const config = JSON.parse(
  await readFile(path.join(root, "business.json"), "utf8"),
);
const siteUrl = new URL(config.siteUrl).href;
if (new URL(siteUrl).protocol !== "https:")
  throw new Error("siteUrl must use HTTPS.");
await generateQR();
await mkdir(dist, { recursive: true });
await cp(path.join(root, "public"), dist, { recursive: true });
await cp(path.join(root, "styles.css"), path.join(dist, "styles.css"));
const tokens = {
  SITE_URL: siteUrl,
  PHONE: config.phone,
  PHONE_DISPLAY: config.phoneDisplay,
  EMAIL: config.email,
  STREET: config.street,
  MAP_URL: config.mapUrl,
  PORTFOLIO_URL: config.portfolioUrl,
  INSTAGRAM: config.instagram,
  FACEBOOK: config.facebook,
  YOUTUBE: config.youtube,
};
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
let html = await readFile(path.join(root, "index.html"), "utf8");
html = html.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
  if (!(key in tokens)) throw new Error(`Unknown template token: ${key}`);
  return escape(tokens[key]);
});
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: config.name,
  url: siteUrl,
  telephone: config.phone,
  email: config.email,
  image: `${siteUrl}assets/social-cover.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: config.street,
    addressLocality: "Bou Argoub",
    addressRegion: "Nabeul",
    postalCode: config.postalCode,
    addressCountry: "TN",
  },
  sameAs: [
    config.instagram,
    config.facebook,
    config.youtube,
    config.portfolioUrl,
  ],
};
html = html.replace(
  "</head>",
  `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>\n</head>`,
);
await writeFile(path.join(dist, "index.html"), html);
const vcardEscape = (value) =>
  String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
const card = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  `FN:${vcardEscape(config.name)}`,
  `N:;${vcardEscape(config.name)};;;`,
  `ORG:${vcardEscape(config.name)}`,
  `TEL;TYPE=WORK,VOICE:${config.phone}`,
  `EMAIL;TYPE=WORK:${config.email}`,
  `URL:${siteUrl}`,
  `ADR;TYPE=WORK:;;${vcardEscape(config.street)};Bou Argoub;Nabeul;${config.postalCode};Tunisie`,
  "NOTE:Photographie, production vidéo, graphic design et location de studio.",
  "END:VCARD",
  "",
].join("\r\n");
await writeFile(path.join(dist, "dodo-production.vcf"), card);
await writeFile(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`,
);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}</loc></url></urlset>\n`,
);
await build({
  entryPoints: [path.join(root, "app.js")],
  bundle: true,
  outfile: path.join(dist, "app.js"),
  minify: true,
  target: ["es2020"],
  legalComments: "none",
});
console.log(`Built DODO Production contact page for ${siteUrl}`);
