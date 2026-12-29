import type { Article } from "@/content/articles";
import { links, profile } from "@/content/profile";

const personId = `${profile.url}/#person`;
const websiteId = `${profile.url}/#website`;

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: profile.name,
        url: profile.url,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        url: profile.url,
        name: profile.name,
        isPartOf: { "@id": websiteId },
        mainEntity: {
          "@type": "Person",
          "@id": personId,
          name: profile.name,
          url: profile.url,
          image: `${profile.url}/avatar.jpg`,
          description: profile.description,
          jobTitle: profile.role,
          worksFor: { "@type": "Organization", ...profile.company },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "UNICEN",
            url: "https://www.unicen.edu.ar",
          },
          sameAs: links
            .map((link) => link.url)
            .filter((url) => url.startsWith("https://")),
        },
      },
    ],
  };
}

export function articleStructuredData(article: Article) {
  const url = `${profile.url}/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: "en",
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: profile.url,
    },
    isPartOf: { "@id": websiteId },
  };
}
