import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <Reveal direction="up" duration={0.5}>
          <span className="section-eyebrow">
            <span className="h-px w-8 bg-amber-400/70" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      {title && (
        <Reveal direction="up" duration={0.6} delay={0.08}>
          <h2
            className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] ${
              light ? "text-white" : "text-wood-50"
            }`}
          >
            {title}
          </h2>
        </Reveal>
      )}
      {subtitle && (
        <Reveal direction="up" duration={0.6} delay={0.16}>
          <p className={`font-serif text-lg sm:text-xl leading-relaxed ${light ? "text-opal-100/80" : "text-wood-200/80"}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
