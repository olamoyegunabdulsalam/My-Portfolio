import Hero from "../components/Hero.jsx";
import Problem from "../components/Problem.jsx";
import Approach from "../components/Approach.jsx";
import FeaturedWork from "../components/FeaturedWork.jsx";
import WebsiteCheck from "../components/WebsiteCheck.jsx";
import Explore from "../components/Explore.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { PAGE_META } from "../content/site.js";

export default function Home() {
  usePageMeta(PAGE_META["/"].name, PAGE_META["/"].description, { path: "/" });
  return (
    <>
      <Hero />
      <Problem />
      <Approach compact />
      <FeaturedWork />
      <WebsiteCheck />
      <Explore />
    </>
  );
}
