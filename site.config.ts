/**
 * Everything the owner may need to change lives here.
 * The site's address: https://jaocatech.com in production (NEXT_PUBLIC_SITE_URL overrides it),
 * the Vercel address on previews, and localhost when running on this Mac.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_ENV === "production" ? "https://jaocatech.com" : undefined) ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3100");

export const site = {
  name: "JAOCA TECHNOLOGIES LTD",
  shortName: "JAOCA",
  url: siteUrl,
  email: "charlesagujesse@gmail.com",
  description:
    "JAOCA TECHNOLOGIES LTD is a Nigerian technology company that turns ideas into working digital products: web and mobile software, online platforms and digital tools.",
  year: 2026,
} as const;
