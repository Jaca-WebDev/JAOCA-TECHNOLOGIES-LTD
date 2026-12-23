/**
 * JAOCA's products, in the order they appear on the site.
 * To add a product: copy an entry, put its pictures in public/products/, and fill it in.
 * Each product is shown as its own full-width card with its picture behind it.
 */
export type Product = {
  /** Shown to screen readers and used as the card's title. */
  readonly name: string;
  /** "Live" shows a green tag; anything else (e.g. "Coming soon") shows a neutral tag. */
  readonly status: string;
  /** One or two sentences on what the product does. */
  readonly description: string;
  /** Where "Visit …" goes. Leave out for a product that isn't public yet. */
  readonly url?: string;
  /** The product's logo (wide, transparent background works best). Leave out to show the name as text. */
  readonly logo?: { readonly src: string; readonly width: number; readonly height: number };
  /** The picture behind the card, usually from the product's home page. */
  readonly image?: { readonly src: string; readonly width: number; readonly height: number };
};

export const PRODUCTS: readonly Product[] = [
  {
    name: "TERVORI",
    status: "Live",
    description:
      "Search any business by name before you buy from it or pay it, and see what can be confirmed: its CAC registration, whether its website, phone, email and bank account are really its own, verified customer reviews, and scam reports from other users.",
    url: "https://www.tervori.com",
    logo: { src: "/products/tervori-logo.webp", width: 1100, height: 299 },
    image: { src: "/products/tervori-world.webp", width: 1422, height: 941 },
  },
];
