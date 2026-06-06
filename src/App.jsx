import { lazy, Suspense, useEffect, useState } from "react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import Loader from "./components/layout/Loader";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Rooms from "./components/sections/Rooms";
import Amenities from "./components/sections/Amenities";
import Gallery from "./components/sections/Gallery";
import Booking from "./components/sections/Booking";
import Location from "./components/sections/Location";
import Contact from "./components/sections/Contact";

// Chargé à la demande : Swiper alourdit le bundle initial pour une section sous la ligne de flottaison.
const Testimonials = lazy(() => import("./components/sections/Testimonials"));

function DocumentMeta() {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", t.meta.description);
  }, [t, lang]);

  return null;
}

function SiteContent({ ready }) {
  return (
    <div className={`transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
      <DocumentMeta />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Gallery />
        <Suspense fallback={<div className="h-[600px]" aria-hidden="true" />}>
          <Testimonials />
        </Suspense>
        <Booking />
        <Location />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <Loader onFinish={() => setLoaded(true)} />
      <SiteContent ready={loaded} />
    </LanguageProvider>
  );
}

export default App;
