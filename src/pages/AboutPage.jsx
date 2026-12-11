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
      <PageCta eyebrow="Next" lines={["How I think", "about the web."]} to="/writing" label="Read the journal" secondary={{ to: "/work", label: "See the work" }} />
    </div>
  );
}
