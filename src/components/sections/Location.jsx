import { MapPin } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Location() {
  const { t } = useLanguage();

  return (
    <section id="location" className="relative bg-wood-900/40 py-24 sm:py-32">
      <div className="container-padded flex flex-col gap-14">
        <SectionHeading
          eyebrow={t.location.eyebrow}
          title={t.location.title}
          subtitle={t.location.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal direction="right">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-wood-800 shadow-xl shadow-black/30 sm:h-[480px]">
              <iframe
                title="Localisation de l'Hôtel Alia sur Google Maps"
                src={t.location.mapEmbedSrc}
                className="h-full w-full grayscale-[35%] contrast-[1.05] sepia-[12%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2.5 bg-gradient-to-t from-wood-950/90 to-transparent px-6 py-5">
                <MapPin size={18} className="text-amber-300" />
                <span className="font-serif text-sm sm:text-base text-opal-100">{t.location.address}</span>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal direction="left">
              <div className="rounded-2xl border border-wood-800 bg-wood-950/50 p-6 sm:p-7">
                <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-amber-400">{t.location.distancesTitle}</h3>
                <ul className="flex flex-col gap-4">
                  {t.location.distances.map((d) => {
                    const Icon = d.icon;
                    return (
                      <li key={d.label} className="flex items-center justify-between gap-4">
                        <span className="flex items-center gap-3 text-sm text-wood-200">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-opal-500/10 text-opal-300">
                            <Icon size={16} />
                          </span>
                          {d.label}
                        </span>
                        <span className="whitespace-nowrap text-sm font-medium text-amber-300">{d.value}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.12}>
              <div className="rounded-2xl border border-wood-800 bg-wood-950/50 p-6 sm:p-7">
                <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-amber-400">{t.location.hoursTitle}</h3>
                <ul className="flex flex-col gap-3.5">
                  {t.location.hours.map((h) => (
                    <li key={h.label} className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-wood-300">{h.label}</span>
                      <span className="font-medium text-opal-200">{h.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
