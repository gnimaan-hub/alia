import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const PARTICLE_COUNT = 22;

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 10,
        opacity: 0.15 + Math.random() * 0.35,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-amber-300"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            bottom: -20,
            opacity: p.opacity,
            boxShadow: "0 0 8px 2px rgba(229, 164, 49, 0.35)",
          }}
          animate={{ y: [0, -520], opacity: [0, p.opacity, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "32%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.68, 0.94]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "55%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero" ref={ref} className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-wood-950">
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <img
          src="/images/Accueil.webp"
          alt="Hall d'accueil de l'Hôtel Alia baigné de lumière chaude"
          className="h-[120%] w-full object-cover object-center"
          fetchPriority="high"
          loading="eager"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-wood-950/88 via-wood-950/72 to-wood-950"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-transparent to-wood-950/30" />
      {/* Voile renforcé derrière le texte pour garantir le contraste quel que soit le contenu de la photo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_46%,_rgba(25,16,10,0.62)_0%,_transparent_72%)]" />

      <Particles />

      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center text-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="container-padded flex flex-col items-center gap-6">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="section-eyebrow [text-shadow:0_2px_12px_rgba(12,8,5,0.55)]"
          >
            <span className="h-px w-8 bg-amber-400/70" />
            {t.hero.eyebrow}
            <span className="h-px w-8 bg-amber-400/70" />
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.25] text-white max-w-4xl [text-shadow:0_4px_28px_rgba(12,8,5,0.65)]"
          >
            {t.hero.title}{" "}
            <span className="text-gradient-amber italic">{t.hero.titleHighlight}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-serif max-w-2xl text-lg sm:text-xl leading-relaxed text-opal-100/90 [text-shadow:0_2px_16px_rgba(12,8,5,0.6)]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.64 }}
            className="mt-2 flex flex-col items-center gap-4 sm:flex-row"
          >
            <button onClick={() => goTo("booking")} className="btn-primary">
              {t.hero.ctaPrimary}
            </button>
            <button onClick={() => goTo("about")} className="btn-secondary">
              {t.hero.ctaSecondary}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.78 }}
            className="mt-10 grid grid-cols-3 gap-6 sm:gap-12"
          >
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 [text-shadow:0_2px_10px_rgba(12,8,5,0.55)]">
                <span className="font-display text-2xl sm:text-3xl text-amber-300">{stat.value}</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-opal-200/80 text-center max-w-[8rem]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.button
          onClick={() => goTo("about")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ opacity: { delay: 1, duration: 0.6 }, y: { delay: 1.2, duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
          className="absolute bottom-8 inline-flex flex-col items-center gap-2 text-opal-200/70 hover:text-amber-300 transition-colors"
          aria-label={t.hero.scrollHint}
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">{t.hero.scrollHint}</span>
          <ChevronDown size={20} />
        </motion.button>
      </motion.div>
    </section>
  );
}
