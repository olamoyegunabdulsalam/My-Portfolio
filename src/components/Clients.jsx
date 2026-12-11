import SectionHeading from "./ui/SectionHeading.jsx";
import EditorialRows from "./ui/EditorialRows.jsx";

const CLIENTS = [
  {
    number: "01",
    title: "Lion-Way Ventures",
    meta: "Business website · Solar, power & mobility",
    image: "/images/clients/lion-way-ventures.webp",
    detail:
      "A digital storefront for a Lagos-based solar and power solutions company. The website brings its range of inverters, solar street lights, and electric bikes into one place, helping potential customers explore available solutions, understand the offerings, and take the next step toward requesting a quote.",
    built: [
      "Product & service pages",
      "Search engine optimization",
      "Quote request flow",
    ],
    href: "https://lionwayventures.com",
  },
  {
    number: "02",
    title: "David Career Hub (DCH)",
    meta: "Event & conference website",
    image: "/images/clients/david-career-hub.webp",
    detail:
      "A dedicated online presence for the David Career Hub conference. Designed to give prospective attendees a clear picture of the event, communicate essential information, and make it easier to stay informed before and during the conference.",
    href: "https://dch-conference-2026.vercel.app",
  },
  {
    number: "03",
    title: "KDU Faculty of Applied Science",
    meta: "Academic · International conference",
    image: "/images/clients/kdu-faculty-applied-science.webp",
    detail:
      "An online platform for the Faculty of Applied Science's international conference. The website gives the event a dedicated digital presence, helping visitors discover the conference and access relevant information through a central destination.",
    href: "https://faps2026.koladaisiuniversity.edu.ng/",
  },
  {
    number: "04",
    title: "Thrust Agency",
    meta: "Creative & professional agency website",
    image: "/images/clients/thrust-agency.webp",
    detail:
      "A digital home for Thrust Agency, built to give the agency a clearer way to introduce its work, communicate its services, and establish a professional presence for people discovering the brand online.",
    href: "https://thrustagency.nebourhood.org",
  },
  {
    number: "05",
    title: "The Lawrence Methods",
    meta: "Personal brand · Business development",
    image: "/images/clients/the-lawrence-methods.webp",
    detail:
      "A personal website for a business development and growth professional. It creates a central space to communicate professional expertise, introduce the individual's work, and help visitors understand the value behind the personal brand.",
    href: "https://thelawrence.nebourhood.org",
  },
  {
    number: "06",
    title: "Kayjih Bloom Haven",
    meta: "Event planning · Money bouquets",
    image: "/images/clients/kayjih-bloom-haven.webp",
    detail:
      "A business website for an event-planning and money bouquet brand. Built to showcase its offerings, give potential customers a better understanding of its services, and provide a direct path for booking and enquiries.",
    href: "https://kayjih-bloom-haven.vercel.app",
  },
];

export default function Clients() {
  return (
    <section
      id="clients"
      className="relative overflow-hidden px-5 md:px-10 lg:px-16 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="SELECTED WORK"
          lead="Good websites do more"
          trail="than just look good."
          align="left"
        />

        <EditorialRows items={CLIENTS} />
      </div>
    </section>
  );
}
