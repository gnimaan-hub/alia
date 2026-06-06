import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="relative border-t border-wood-800 bg-wood-950 pt-16 pb-8">
      <div className="container-padded grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 lg:col-span-1">
          <span className="font-display text-2xl tracking-[0.25em] text-gradient-amber">ALIA</span>
          <p className="font-serif text-base leading-relaxed text-wood-300">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs uppercase tracking-[0.3em] text-amber-400">{t.footer.navTitle}</h3>
          <ul className="flex flex-col gap-2">
            {t.nav.links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => goTo(link.id)}
                  className="text-sm text-wood-300 transition-colors hover:text-amber-300"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs uppercase tracking-[0.3em] text-amber-400">{t.footer.contactTitle}</h3>
          <ul className="flex flex-col gap-3 text-sm text-wood-300">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-opal-300" />
              <span>{t.contact.details.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-opal-300" />
              <a href={`tel:${t.contact.details.phone.replace(/\s+/g, "")}`} className="hover:text-amber-300">
                {t.contact.details.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-opal-300" />
              <a href={`mailto:${t.contact.details.email}`} className="hover:text-amber-300">
                {t.contact.details.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs uppercase tracking-[0.3em] text-amber-400">{t.footer.legalTitle}</h3>
          <ul className="flex flex-col gap-2">
            {t.footer.legal.map((item) => (
              <li key={item} className="text-sm text-wood-300">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-padded mt-12 flex flex-col items-center gap-2 border-t border-wood-800 pt-6 text-xs text-wood-400 sm:flex-row sm:justify-between">
        <span>© {year} Hôtel Alia — Djibouti. {t.footer.rights}</span>
        <span className="tracking-[0.2em] uppercase text-wood-400">Bois sombre · Ambre · Opale</span>
      </div>
    </footer>
  );
}
