import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/config/site.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Fills <head> metadata from src/config/site.js so personal details live in one place. */
function siteMeta() {
  const { identity, contact, websiteUrl, keywords = [], googleSiteVerification } = site;
  const title = `${identity.fullName} | ${identity.profession} Portfolio`;
  const description = `${identity.fullName}, ${identity.profession} in ${identity.location}. ${identity.intro}`;
  const url = websiteUrl.replace(/\/$/, "");
  const ogImage = url ? `${url}${identity.portrait.src}` : "";

  const sameAs = [contact.linkedin, contact.github, contact.upwork, contact.fiverr].filter(Boolean);
  const person = {
    "@type": "Person",
    ...(url && { "@id": `${url}/#person` }),
    name: identity.fullName,
    jobTitle: identity.profession,
    description: identity.intro,
    ...(url && { url: `${url}/`, image: ogImage }),
    email: `mailto:${contact.email}`,
    ...(sameAs.length && { sameAs }),
    address: { "@type": "PostalAddress", addressLocality: identity.location.split(",")[0].trim(), addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "Innobles Technology Pvt Ltd" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Budge Budge Institute of Technology" },
    knowsAbout: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "SaaS", "Full stack development"],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      ...(url
        ? [
            {
              "@type": "WebSite",
              "@id": `${url}/#website`,
              url: `${url}/`,
              name: `${identity.fullName} Portfolio`,
              alternateName: ["Rajan Works", "rajanworks.online"],
              publisher: { "@id": `${url}/#person` },
            },
            {
              "@type": "ProfilePage",
              "@id": `${url}/#profile`,
              url: `${url}/`,
              name: title,
              mainEntity: { "@id": `${url}/#person` },
            },
          ]
        : []),
    ],
  };

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="author" content="${esc(identity.fullName)}" />`,
    keywords.length && `<meta name="keywords" content="${esc(keywords.join(", "))}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    googleSiteVerification && `<meta name="google-site-verification" content="${esc(googleSiteVerification)}" />`,
    `<meta property="og:site_name" content="${esc(identity.fullName)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    url && `<link rel="canonical" href="${esc(url)}/" />`,
    url && `<meta property="og:url" content="${esc(url)}/" />`,
    ogImage && `<meta property="og:image" content="${esc(ogImage)}" />`,
    ogImage && `<meta property="og:image:alt" content="${esc(identity.portrait.alt)}" />`,
    ogImage && `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean);

  return {
    name: "site-meta",
    transformIndexHtml(html) {
      return html.replace("<!--SITE_META-->", tags.join("\n    "));
    },
    // robots.txt and sitemap.xml for search engines, built from the same domain.
    generateBundle() {
      if (!url) return;
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n` });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMeta()],
});
