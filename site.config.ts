import type { SiteConfig } from "#shared/seo";

// Project #8 · PDF & Documents · local: http://localhost:4191
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Office Letter Generator",
  tagline: "Free Office Letter Generator tools that run in your browser",
  description: "Office Letter Generator for employees and HR in Pakistan and the Gulf: Experience letter generator, Salary certificate generator, Leave application generator, Complaint letter generator, Resignation letter generator, Offer letter generator, NOC letter generator, Character certificate template, Bank application templates, Transfer/relieving letter generator, Warning letter generator. Free tools that run in your browser — your files never leave your device.",
  url: "https://letterkit.netlify.app",
  theme: { accent: "#7bea85" },
  tools: [
    { slug: "", name: "Experience letter generator", description: "Experience letter generator — Employer templates. Free, private and works in your browser; nothing is uploaded." },
    { slug: "salary-certificate-generator", name: "Salary certificate generator", description: "Salary certificate generator — For bank and visa use. Free, private and works in your browser; nothing is uploaded." },
    { slug: "leave-application-generator", name: "Leave application generator", description: "Leave application generator — School and office. Free, private and works in your browser; nothing is uploaded." },
    { slug: "complaint-letter-generator", name: "Complaint letter generator", description: "Complaint letter generator — Utilities and services. Free, private and works in your browser; nothing is uploaded." },
    { slug: "resignation-letter-generator", name: "Resignation letter generator", description: "Resignation letter generator — Polite formats. Free, private and works in your browser; nothing is uploaded." },
    { slug: "offer-letter-generator", name: "Offer letter generator", description: "Offer letter generator — For small companies. Free, private and works in your browser; nothing is uploaded." },
    { slug: "noc-letter-generator", name: "NOC letter generator", description: "NOC letter generator — Common NOC formats. Free, private and works in your browser; nothing is uploaded." },
    { slug: "character-certificate-template", name: "Character certificate template", description: "Character certificate template — Schools and employers. Free, private and works in your browser; nothing is uploaded." },
    { slug: "bank-application-templates", name: "Bank application templates", description: "Bank application templates — Letters to bank manager. Free, private and works in your browser; nothing is uploaded." },
    { slug: "transfer-relieving-letter-generator", name: "Transfer/relieving letter generator", description: "Transfer/relieving letter generator — HR formats. Free, private and works in your browser; nothing is uploaded." },
    { slug: "warning-letter-generator", name: "Warning letter generator", description: "Warning letter generator — HR formats. Free, private and works in your browser; nothing is uploaded." },
  ],
};
