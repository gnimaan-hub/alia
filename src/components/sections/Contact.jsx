import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const fieldClass =
  "w-full rounded-xl border border-wood-700 bg-wood-950/60 px-4 py-3 text-sm text-wood-100 placeholder:text-wood-500 transition-colors duration-200 focus:border-amber-400/60 focus:outline-none focus:ring-1 focus:ring-amber-400/40";

const labelClass = "text-xs uppercase tracking-[0.2em] text-wood-300";

export default function Contact() {
  const { t } = useLanguage();
  const f = t.contact.form;
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onBlur" });

  const onSubmit = async (data) => {
    // Pas de back-end pour l'instant : message journalisé côté client.
    console.log("Message de contact :", data);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="relative bg-wood-950 py-24 sm:py-32">
      <div className="container-padded grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} align="left" />

          <Reveal direction="up" delay={0.15}>
            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-4 rounded-2xl border border-wood-800 bg-wood-900/40 p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-400/10 text-amber-300">
                  <Phone size={18} />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-wood-400">{t.contact.details.phoneLabel}</span>
                  <a href={`tel:${t.contact.details.phone.replace(/\s+/g, "")}`} className="font-display text-lg text-wood-50 hover:text-amber-300">
                    {t.contact.details.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-wood-800 bg-wood-900/40 p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-400/10 text-amber-300">
                  <Mail size={18} />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-wood-400">{t.contact.details.emailLabel}</span>
                  <a href={`mailto:${t.contact.details.email}`} className="font-display text-lg text-wood-50 hover:text-amber-300">
                    {t.contact.details.email}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-wood-800 bg-wood-900/40 p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-400/10 text-amber-300">
                  <MapPin size={18} />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-wood-400">{t.contact.details.addressLabel}</span>
                  <span className="font-display text-lg text-wood-50">{t.contact.details.address}</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal direction="left">
          <div className="rounded-3xl border border-wood-800 bg-wood-900/50 p-6 sm:p-10">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className={labelClass}>{f.name}</span>
                  <input className={fieldClass} {...register("name", { required: true })} />
                  {errors.name && <span className="text-xs text-amber-400">{t.booking.form.errors.required}</span>}
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className={labelClass}>{f.email}</span>
                  <input
                    type="email"
                    className={fieldClass}
                    {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
                  />
                  {errors.email && (
                    <span className="text-xs text-amber-400">
                      {errors.email.type === "pattern" ? t.booking.form.errors.email : t.booking.form.errors.required}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className={labelClass}>{f.subject}</span>
                <input className={fieldClass} {...register("subject", { required: true })} />
                {errors.subject && <span className="text-xs text-amber-400">{t.booking.form.errors.required}</span>}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className={labelClass}>{f.message}</span>
                <textarea rows={5} className={`${fieldClass} resize-none`} {...register("message", { required: true })} />
                {errors.message && <span className="text-xs text-amber-400">{t.booking.form.errors.required}</span>}
              </label>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> {f.submitting}
                    </>
                  ) : (
                    f.submit
                  )}
                </button>

                <AnimatePresence>
                  {sent && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2 text-sm text-opal-300"
                    >
                      <CheckCircle2 size={16} /> {f.success}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
