import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Amenities() {
  const { t } = useLanguage();

  return (
    <section id="amenities" className="relative bg-wood-900/40 py-24 sm:py-32">
      <div className="container-padded flex flex-col gap-16">
        <SectionHeading eyebrow={t.amenities.eyebrow} title={t.amenities.title} subtitle={t.amenities.subtitle} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.amenities.items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} direction="up" delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-wood-800 bg-wood-950/50">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                      width="480"
                      height="360"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/30 to-transparent" />
                    <span className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/90 text-wood-950 shadow-lg">
                      <Icon size={18} />
                    </span>
                  </div>
                  <div className="flex flex-col gap-2.5 p-6">
                    <h3 className="font-display text-xl text-wood-50">{item.name}</h3>
                    <p className="font-serif text-base leading-relaxed text-wood-300">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal direction="up">
          <div className="rounded-3xl border border-wood-800 bg-wood-950/40 p-8 sm:p-10">
            <h3 className="mb-7 text-center text-xs uppercase tracking-[0.35em] text-amber-400">
              {t.amenities.highlightsTitle}
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
              {t.amenities.highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <div key={h.label} className="flex flex-col items-center gap-2.5 text-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-wood-700 text-opal-300 transition-colors duration-300 group-hover:border-amber-400/50">
                      <Icon size={20} />
                    </span>
                    <span className="text-xs sm:text-sm text-wood-300">{h.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
