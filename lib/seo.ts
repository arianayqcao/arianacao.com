import type { Metadata } from "next";

export const siteUrl = new URL("https://arianacao.com");
export const siteName = "Ariana Cao";
export const siteDescription =
  "Ariana Cao is a product designer who builds like an engineer, thinks like a founder, and prototypes like a kid. Based in Seattle, WA. · Informatics @ UW / Campus Leader @ Figma / Design Lead @ DubHacks / Spur · World Studios '26 / DubCoin System · DubHacks";
export const linkedInUrl = "https://www.linkedin.com/in/ariana-yq-cao/";

export const portfolioPages = {
  home: "/",
  about: "/about",
  play: "/play",
  spur: "/work/spur",
  dubcoin: "/work/dubcoin-system",
} as const;

export function pageMetadata(
  path: (typeof portfolioPages)[keyof typeof portfolioPages],
  title: string,
  description: string,
  image = { url: "/link-preview.png", alt: "Ariana Cao’s portfolio homepage, with a caterpillar on a large red apple" },
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image" },
  };
}
