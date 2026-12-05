import { pageMetadata, portfolioPages, siteDescription, siteName, siteUrl } from "@/lib/seo";
import HomePage from "./HomePage";

export const metadata = pageMetadata(
  portfolioPages.home,
  "Ariana Cao | Product Designer in Seattle",
  siteDescription,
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
