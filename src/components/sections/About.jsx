import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { useCountUp } from "../../hooks/useCountUp";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

function StatCard({ icon: Icon, value, suffix, label, delay }) {
  const { ref, value: animated } = useCountUp(value);

  return (
    <Reveal direction="up" delay={delay} className="h-full">
      <div
        ref={ref}
        className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-wood-800 bg-wood-900/50 px-6 py-8 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-400/40 hover:bg-wood-900"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/10 text-amber-300 transition-colors duration-300 group-hover:bg-amber-400/20">
          <Icon size={22} />
        </span>
        <span className="font-display text-3xl sm:text-4xl text-opal-100">
          {animated}
          <span className="text-amber-300">{suffix}</span>
        </span>
        <span className="text-xs uppercase tracking-[0.2em] text-wood-300">{label}</span>
      </div>
    </Reveal>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden bg-wood-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-opal-500/10 blur-3xl" />

      <div className="container-padded relative grid gap-16 lg:grid-cols-2 lg:items-center">
        <Reveal direction="right" className="relative">
          <div className="relative aspect-[4/5] w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl shadow-black/40">
            <img
              src="/images/facade-arbre.webp"
              alt={t.about.imageAlt}
              className="h-full w-full object-cover"
              loading="lazy"
              width="640"
              height="800"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wood-950/70 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute -bottom-8 -right-4 sm:right-6 hidden sm:flex max-w-[15rem] flex-col gap-1 rounded-2xl border border-amber-400/30 bg-wood-900/95 px-6 py-5 backdrop-blur-sm shadow-xl shadow-black/40 animate-float"
          >
            <span className="font-display text-2xl text-amber-300">Boulevard Lyautey</span>
            <span className="text-xs uppercase tracking-[0.2em] text-opal-200/70">Djibouti, République de Djibouti</span>
          </motion.div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            align="left"
          />

          <div className="flex flex-col gap-4">
            {t.about.paragraphs.map((p, i) => (
              <Reveal key={i} direction="up" delay={0.1 + i * 0.08}>
                <p className="font-serif text-lg leading-relaxed text-wood-200/85">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {t.about.stats.map((stat, i) => (
              <StatCard key={stat.label} {...stat} delay={0.1 * i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
