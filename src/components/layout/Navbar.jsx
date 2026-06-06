import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useActiveSection } from "../../hooks/useActiveSection";

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sectionIds = t.nav.links.map((link) => link.id);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-wood-950/85 backdrop-blur-md border-b border-wood-800/80 shadow-lg shadow-black/20"
            : "bg-gradient-to-b from-wood-950/70 to-transparent"
        }`}
      >
        <nav className="container-padded flex items-center justify-between py-4">
          <button
            onClick={() => goTo("hero")}
            className="font-display text-xl sm:text-2xl tracking-[0.25em] text-gradient-amber"
          >
            ALIA
          </button>

          <ul className="hidden lg:flex items-center gap-1">
            {t.nav.links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => goTo(link.id)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                    active === link.id ? "text-amber-300" : "text-wood-200 hover:text-amber-200"
                  }`}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute left-4 right-4 -bottom-0.5 h-px bg-amber-400"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              aria-label="Changer de langue"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-wood-700 px-3.5 py-2 text-xs uppercase tracking-[0.2em] text-wood-200 transition-colors duration-300 hover:border-amber-400/60 hover:text-amber-300"
            >
              <Globe size={14} />
              {t.nav.langSwitch}
            </button>
            <button onClick={() => goTo("booking")} className="btn-primary hidden sm:inline-flex !px-5 !py-2.5 !text-[11px]">
              {t.nav.cta}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-wood-700 p-2.5 text-wood-100"
              aria-label="Ouvrir le menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-wood-950/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container-padded flex items-center justify-between py-4">
              <span className="font-display text-xl tracking-[0.25em] text-gradient-amber">ALIA</span>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-wood-700 p-2.5 text-wood-100"
                aria-label="Fermer le menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col items-center justify-center gap-2">
              {t.nav.links.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: "easeOut" }}
                  onClick={() => goTo(link.id)}
                  className={`font-display text-3xl py-2.5 transition-colors duration-300 ${
                    active === link.id ? "text-amber-300" : "text-wood-100 hover:text-amber-200"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * (t.nav.links.length + 1), duration: 0.4 }}
                onClick={toggleLang}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-wood-700 px-5 py-3 text-xs uppercase tracking-[0.25em] text-wood-200"
              >
                <Globe size={14} />
                {lang === "fr" ? "Switch to English" : "Passer en français"}
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * (t.nav.links.length + 2), duration: 0.4 }}
                onClick={() => goTo("booking")}
                className="btn-primary mt-4"
              >
                {t.nav.cta}
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
