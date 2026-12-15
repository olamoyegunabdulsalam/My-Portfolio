
export const SITE_URL = "https://buildwithabdul.name.ng";
export const SITE_NAME = "Abdulsalam | Web Developer";
export const DEFAULT_TITLE =
  "Olamoyegun Abdulsalam | Web Developer for Coaches & Consultants";
export const DEFAULT_DESCRIPTION =
  "Olamoyegun Abdulsalam builds strategic WordPress and custom-coded websites for coaches, consultants and professional firms, helping them communicate their value, build credibility and attract client enquiries.";
export const DEFAULT_IMAGE = "/abdulsalam.png";

export const PAGE_META = {
  "/": { name: "", description: DEFAULT_DESCRIPTION },
  "/work": {
    name: "Work",
    description: "Explore selected website projects and case studies by Olamoyegun Abdulsalam, including business websites, web applications and digital products."
  },
  "/services": {
    name: "Services",
    description: "Explore WordPress websites, custom web development, landing pages and website improvement services for coaches, consultants and professional firms."
  },
  "/about": {
    name: "About",
    description: "Learn about Olamoyegun Abdulsalam, a web developer building WordPress websites and custom web applications for businesses and professional firms."
  },
  "/writing": {
    name: "Writing",
    description: "Read practical articles by Olamoyegun Abdulsalam on website development, WordPress, SEO, web hosting, technology and building better online experiences."
  },
};

export const titleFor = (name) => (name ? `${name} | ${SITE_NAME}` : DEFAULT_TITLE);
