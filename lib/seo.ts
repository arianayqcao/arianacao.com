import type { Metadata } from "next";

export const siteUrl = new URL("https://arianacao.com");
export const siteName = "Ariana Cao";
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
  image = { url: "/images/about/hero-portrait.png", alt: "Portrait of Ariana Cao" },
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
