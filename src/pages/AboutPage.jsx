import About from "../components/About.jsx";
import Resume from "../components/Resume.jsx";
import PageCta from "../components/ui/PageCta.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { PAGE_META } from "../content/site.js";

export default function AboutPage() {
  usePageMeta(PAGE_META["/about"].name, PAGE_META["/about"].description, { path: "/about" });
  return (
    <div className="pt-16 md:pt-20">
      <About />
      <Resume />
      <PageCta
        eyebrow="Explore"
        lines={["Good websites", "start with purpose."]}
        to="/work"
        label="Explore my work"
        secondary={{ to: "/writing", label: "Read my articles" }}
      />
    </div>
  );
}
