import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/config/site.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Fills <head> metadata from src/config/site.js so personal details live in one place. */
function siteMeta() {
  const { identity, contact, websiteUrl } = site;
  const title = `${identity.fullName} | ${identity.profession}`;
  const description = identity.intro;
  const url = websiteUrl.replace(/\/$/, "");
  const ogImage = url ? `${url}${identity.portrait.src}` : "";

  const sameAs = [contact.linkedin, contact.github].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.fullName,
    jobTitle: identity.profession,
    ...(url && { url }),
    ...(sameAs.length && { sameAs }),
    address: { "@type": "PostalAddress", addressLocality: identity.location.split(",")[0].trim(), addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "Innobles Technology Pvt. Ltd." },
    alumniOf: "Budge Budge Institute of Technology",
  };

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="author" content="${esc(identity.fullName)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    url && `<link rel="canonical" href="${esc(url)}/" />`,
    url && `<meta property="og:url" content="${esc(url)}/" />`,
    ogImage && `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean);

  return {
    name: "site-meta",
    transformIndexHtml(html) {
      return html.replace("<!--SITE_META-->", tags.join("\n    "));
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMeta()],
});
