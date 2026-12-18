
export const SITE_URL = "https://buildwithabdul.name.ng";
export const SITE_NAME = "Abdulsalam | Web Developer";
export const DEFAULT_TITLE =
  "Abdulsalam Olamoyegun | Web Developer for Coaches & Consultants"; 
export const DEFAULT_DESCRIPTION =
  "Abdulsalam Olamoyegun builds strategic WordPress and custom-coded websites for coaches, consultants and professional firms, helping them communicate their value, build trust and generate client enquiries.";
export const DEFAULT_IMAGE = "/abdulsalam.png";

export const PAGE_META = {
  "/": { name: "", description: DEFAULT_DESCRIPTION },
  "/work": {
    name: "Work",
    description: "Explore selected website projects and case studies by Abdulsalam Olamoyegun, including business websites, web applications and digital products."
  },
  "/services": {
    name: "Services",
    description: "Explore WordPress websites, custom web development, landing pages and website improvement services for coaches, consultants and professional firms."
  },
  "/about": {
    name: "About",
    description: "Learn about Abdulsalam Olamoyegun, a web developer building strategic WordPress websites and custom web applications for coaches, consultants and professional firms."
  },
  "/writing": {
    name: "Writing",
    description: "Read practical articles by Abdulsalam Olamoyegun on website development, WordPress, SEO, web hosting, technology and building better online experiences."
  },
  "/contact": {
    name: "Contact",
    description: "Tell Abdulsalam Olamoyegun about your project. Start an enquiry for a WordPress or custom-coded website that explains your services and builds client trust."
  },
};

export const titleFor = (name) => (name ? `${name} | ${SITE_NAME}` : DEFAULT_TITLE);
