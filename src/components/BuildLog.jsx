import Timeline from "./ui/Timeline.jsx";

const LOG = [
  {
    marker: "SEPT 2026",
    title: "Vendorly",
    detail:
      "Building an online store that sends orders to WhatsApp. The storefront and WhatsApp ordering are done — working on the AI marketing side now.",
  },
  {
    marker: "AUG 2026",
    title: "GSI Buildathon",
    detail:
      "Built a journal onboarding flow and a wallet-free permanence layer for the Global South Index with Team Lantern. 2nd place.",
  },
  {
    marker: "2026",
    title: "Interschool Hackathon",
    detail:
      "Led the team representing KolaDaisi University against The Polytechnic Ibadan and Precious Cornerstone University. We built CampusMind AI, an assistant that helps students get school updates and study more productively. 1st place.",
  },
  {
    marker: "AUG 2026",
    title: "AuditIQ",
    detail:
      "Built a tool that checks websites for performance, SEO, accessibility and best practices, then explains what needs fixing in plain language.",
  },
  {
    marker: "2025",
    title: "NACOS Hackathon",
    detail:
      "My first hackathon, hosted by the NACOS KolaDaisi chapter. I was in 100 level and still new to web development. Took 4th place and kept building.",
  },
];

export default function BuildLog() {
  return (
    <section className="py-24 md:py-28 px-6 md:px-8 max-w-[1400px] mx-auto">
      <span className="font-mono text-[11px] text-muted">BUILD LOG</span>
      <h2 className="font-display text-3xl md:text-4xl font-semibold mt-2 mb-10 max-w-[20ch]">
        What I've built recently.
      </h2>

<div className="max-w-[900px] mx-auto">
  <Timeline items={LOG} />      
</div>
    </section>
  );
}
