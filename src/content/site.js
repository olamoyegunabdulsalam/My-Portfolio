
export const SITE_URL = "https://abdulsalamdev.vercel.app";
export const SITE_NAME = "Abdulsalam | Web Developer";
export const DEFAULT_TITLE = "Abdulsalam | Web Developer Building Websites Around Business Goals";
export const DEFAULT_DESCRIPTION =
  "I build fast, modern websites and web applications that help businesses communicate their value clearly, build trust and turn visitors into customers.";
export const DEFAULT_IMAGE = "/abdulsalam.png";

export const PAGE_META = {
  "/": { name: "", description: DEFAULT_DESCRIPTION },
  "/work": { name: "Work", description: "Case studies and client websites by Abdulsalam: Vendorly, AuditIQ, DevBalance, and websites for businesses and organizations." },
  "/services": { name: "Services", description: "Business websites, web applications, landing pages and website improvement, built around real business goals." },
  "/about": { name: "About", description: "How Abdulsalam went from not knowing how websites work to building products and websites for real organizations." },
  "/writing": { name: "Writing", description: "Articles by Abdulsalam on websites, hosting and DNS, why websites cost what they do, AI search discoverability, and hiring a web developer in Nigeria." },
};

export const titleFor = (name) => (name ? `${name} | ${SITE_NAME}` : DEFAULT_TITLE);
