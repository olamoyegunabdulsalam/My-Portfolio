import Work from "../components/Work.jsx";
import Clients from "../components/Clients.jsx";
import PageCta from "../components/ui/PageCta.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { PAGE_META } from "../content/site.js";

export default function WorkPage() {
  usePageMeta(PAGE_META["/work"].name, PAGE_META["/work"].description, { path: "/work" });
  return (
    <div className="pt-16 md:pt-20">
      <Work />
      <Clients />
      <PageCta eyebrow="Next" lines={["See what I", "can build for you."]} to="/services" label="View services" />
    </div>
  );
}
