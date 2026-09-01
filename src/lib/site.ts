export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sandrasantos.pt";

const logoUrl = `${BASE_URL}/sandra-santos-hero.jpg`;

export const ORGANIZATION = {
  name: "Sandra Santos",
  url: BASE_URL,
  logo: logoUrl,
  logoImage: { "@type": "ImageObject" as const, url: logoUrl },
  email: "ola@sandrasantos.pt",
  sameAs: [
    "https://instagram.com/sandrasantos.pt/",
    "https://facebook.com/sandrasantos.studio",
  ],
};
