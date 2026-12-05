import { pageMetadata, portfolioPages, siteName, siteUrl } from "@/lib/seo";
import HomePage from "./HomePage";

export const metadata = pageMetadata(
  portfolioPages.home,
  "Ariana Cao | Product Designer in Seattle",
  "Ariana Cao is a product designer who builds like an engineer, thinks like a founder, and prototypes like a kid. Based in Seattle, WA. · Informatics @ UW / Campus Leader @ Figma / Design Lead @ DubHacks / Spur · World Studios ’26 / DubCoin System · DubHacks",
);

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl.href,
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(website).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage />
    </>
  );
}
