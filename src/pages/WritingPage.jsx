import Writing from "../components/Writing.jsx";
import PageCta from "../components/ui/PageCta.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { PAGE_META } from "../content/site.js";

export default function WritingPage() {
  usePageMeta(PAGE_META["/writing"].name, PAGE_META["/writing"].description, { path: "/writing" });
  return (
    <div className="pt-16 md:pt-20">
      <Writing />
      <PageCta eyebrow="Next" lines={["Reading is one thing.", "See what I've built."]} to="/work" label="View my work" />
    </div>
  );
}
