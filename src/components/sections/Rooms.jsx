import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BedDouble, Maximize, Sparkles, Users } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

function RoomCard({ room, t, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { stiffness: 180, damping: 18, mass: 0.4 };
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);
  const glowX = useTransform(x, (v) => `${v * 100}%`);
  const glowY = useTransform(y, (v) => `${v * 100}%`);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px);
    y.set(py);
    rotateYRaw.set((px - 0.5) * 14);
    rotateXRaw.set((0.5 - py) * 14);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <Reveal direction="up" delay={(index % 2) * 0.12}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-wood-800 bg-wood-900/60 shadow-xl shadow-black/30 transition-shadow duration-500 hover:shadow-2xl hover:shadow-amber-900/20"
      >
        <div className="relative h-64 overflow-hidden sm:h-72">
          <img
            src={room.image}
            alt={room.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            width="640"
            height="420"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/10 to-transparent" />

          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: useMotionTemplate`radial-gradient(220px circle at ${glowX} ${glowY}, rgba(229,164,49,0.28), transparent 70%)`,
            }}
          />

          {room.badge && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-wood-950 shadow-lg">
              <Sparkles size={12} />
              {room.badge}
            </span>
          )}

          <div className="absolute bottom-4 right-4 flex flex-col items-end gap-0.5 rounded-xl bg-wood-950/70 px-4 py-2 backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-[0.2em] text-opal-200/70">{t.rooms.priceFrom}</span>
            <span className="font-display text-xl text-amber-300">${room.priceUsd}</span>
            <span className="text-[11px] text-wood-300">{room.priceDjf} DJF{t.rooms.perNight}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl text-wood-50">{room.name}</h3>
          </div>

          <p className="font-serif text-base leading-relaxed text-wood-300">{room.description}</p>

          <div className="flex flex-wrap gap-4 text-sm text-opal-200/80">
            <span className="inline-flex items-center gap-1.5">
              <Maximize size={15} className="text-amber-400" /> {room.size}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users size={15} className="text-amber-400" /> {room.capacity}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble size={15} className="text-amber-400" /> {t.rooms.detailsLabel}
            </span>
          </div>

          <ul className="flex flex-wrap gap-2">
            {room.amenities.map((a) => (
              <li
                key={a}
                className="rounded-full border border-wood-700 px-3 py-1 text-xs text-wood-300 transition-colors group-hover:border-amber-400/30"
              >
                {a}
              </li>
            ))}
          </ul>

          <button
            onClick={() => {
              const el = document.getElementById("booking");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="btn-secondary mt-auto self-start !px-6 !py-3"
          >
            {t.rooms.ctaLabel}
          </button>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Rooms() {
  const { t } = useLanguage();

  return (
    <section id="rooms" className="relative bg-wood-950 py-24 sm:py-32">
      <div className="container-padded flex flex-col gap-14">
        <SectionHeading eyebrow={t.rooms.eyebrow} title={t.rooms.title} subtitle={t.rooms.subtitle} />

        <div className="grid gap-8 sm:grid-cols-2">
          {t.rooms.items.map((room, i) => (
            <RoomCard key={room.id} room={room} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
