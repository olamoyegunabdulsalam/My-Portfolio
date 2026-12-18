import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import Nav from "./components/Nav.jsx";
import MobileDock from "./components/MobileDock.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import Contact from "./components/Contact.jsx";
import Home from "./pages/Home.jsx";
const WorkPage = lazy(() => import("./pages/WorkPage.jsx"));
const ServicesPage = lazy(() => import("./pages/ServicesPage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const WritingPage = lazy(() => import("./pages/WritingPage.jsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.jsx"));
const ArticlePage = lazy(() => import("./pages/ArticlePage.jsx"));

/* New page → top. A #hash (e.g. /work#vendorly) scrolls to that element instead. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }, 350);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      <ScrollManager />
      <Nav />
      <MobileDock />
      <WhatsAppFloat />
      <motion.main
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Contact />
    </div>
  );
}

function NotFound() {
  return (
    <div className="px-6 pt-40 pb-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.05em]">Page not found.</h1>
    </div>
  );
}

export default function App() {
  return (
    // Honour the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="writing" element={<WritingPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="writing/:slug" element={<ArticlePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </MotionConfig>
  );
}
