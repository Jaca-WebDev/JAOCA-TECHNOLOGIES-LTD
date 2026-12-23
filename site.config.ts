/**
 * Everything the owner may need to change lives here.
 * The site's address: set NEXT_PUBLIC_SITE_URL once the domain is bought. Until then it
 * uses the Vercel production address, or localhost when running on this Mac.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3100");

export const site = {
  name: "JAOCA TECHNOLOGIES LTD",
  shortName: "JAOCA",
  url: siteUrl,
  email: "charlesagujesse@gmail.com",
  description:
    "JAOCA TECHNOLOGIES LTD is a Nigerian technology company that turns ideas into working digital products: web and mobile software, online platforms and digital tools.",
  year: 2026,
} as const;
