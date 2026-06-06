import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Gallery() {
  const { t } = useLanguage();
  const items = t.gallery.items;
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length]
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, prev, next]);

  return (
    <section id="gallery" className="relative bg-wood-950 py-24 sm:py-32">
      <div className="container-padded flex flex-col gap-14">
        <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.gallery.subtitle} />

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[240px] lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal
              key={item.src}
              direction="up"
              delay={(i % 4) * 0.07}
              className={i % 7 === 0 ? "col-span-2 row-span-2" : ""}
            >
              <button
                onClick={() => setActiveIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-2xl border border-wood-800"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width="480"
                  height="360"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-950/85 via-wood-950/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-wood-950/60 text-opal-100 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={15} />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-left font-serif text-sm text-opal-100/90 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-wood-950/95 backdrop-blur-md"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-wood-700 text-opal-100 transition-colors hover:border-amber-400/60 hover:text-amber-300"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-wood-700 text-opal-100 transition-colors hover:border-amber-400/60 hover:text-amber-300"
              aria-label="Précédent"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.figure
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.55}
              onDragEnd={(e, info) => {
                if (info.offset.x < -60 || info.velocity.x < -500) next();
                else if (info.offset.x > 60 || info.velocity.x > 500) prev();
              }}
              className="mx-14 sm:mx-24 flex max-h-[82vh] max-w-3xl flex-col items-center gap-4 touch-pan-y select-none"
            >
              <img
                src={items[activeIndex].src}
                alt={items[activeIndex].caption}
                className="max-h-[68vh] w-auto rounded-2xl border border-wood-800 object-contain shadow-2xl shadow-black/50"
                draggable={false}
              />
              <figcaption className="font-serif text-base text-opal-100/85">{items[activeIndex].caption}</figcaption>
              <span className="text-xs uppercase tracking-[0.25em] text-wood-500">
                {activeIndex + 1} / {items.length}
              </span>
            </motion.figure>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-wood-700 text-opal-100 transition-colors hover:border-amber-400/60 hover:text-amber-300"
              aria-label="Suivant"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
