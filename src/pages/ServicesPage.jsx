import Services from "../components/Services.jsx";
import Approach from "../components/Approach.jsx";
import PageCta from "../components/ui/PageCta.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { PAGE_META } from "../content/site.js";

export default function ServicesPage() {
  usePageMeta(PAGE_META["/services"].name, PAGE_META["/services"].description, { path: "/services" });
  return (
    <div className="pt-16 md:pt-20">
      <Services />
      <Approach />
      <PageCta eyebrow="Next" lines={["The person", "behind the work."]} to="/about" label="About me" secondary={{ to: "/work", label: "See the work" }} />
    </div>
  );
}
