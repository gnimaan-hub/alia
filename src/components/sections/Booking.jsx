import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarRange, CheckCircle2, Loader2, Mail, Phone, User, Users } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const fieldClass =
  "w-full rounded-xl border border-wood-700 bg-wood-950/60 px-4 py-3 text-sm text-wood-100 placeholder:text-wood-500 transition-colors duration-200 focus:border-amber-400/60 focus:outline-none focus:ring-1 focus:ring-amber-400/40";

const labelClass = "text-xs uppercase tracking-[0.2em] text-wood-300";

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className={labelClass}>{label}</span>
      {children}
      {error && <span className="text-xs text-amber-400">{error}</span>}
    </label>
  );
}

export default function Booking() {
  const { t } = useLanguage();
  const f = t.booking.form;
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onBlur" });

  const checkIn = watch("checkIn");

  const onSubmit = async (data) => {
    // Pas de back-end pour l'instant : la demande est journalisée côté client.
    // À connecter à un service d'envoi d'e-mail / API de réservation.
    console.log("Demande de réservation :", data);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
  };

  const resetForm = () => {
    reset();
    setSubmitted(false);
  };

  return (
    <section id="booking" className="relative bg-wood-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-wood-700 to-transparent" />

      <div className="container-padded grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <SectionHeading
            eyebrow={t.booking.eyebrow}
            title={t.booking.title}
            subtitle={t.booking.subtitle}
            align="left"
          />

          <Reveal direction="up" delay={0.2}>
            <div className="mt-8 overflow-hidden rounded-3xl border border-wood-800">
              <img
                src="/images/chambre-double2.webp"
                alt="Chambre confortable de l'Hôtel Alia"
                className="h-64 w-full object-cover sm:h-80"
                loading="lazy"
                width="640"
                height="480"
              />
            </div>
          </Reveal>
        </div>

        <Reveal direction="left">
          <div className="rounded-3xl border border-wood-800 bg-wood-900/50 p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center gap-4 py-12 text-center"
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
                    <CheckCircle2 size={32} />
                  </span>
                  <h3 className="font-display text-2xl text-wood-50">{f.success.title}</h3>
                  <p className="font-serif max-w-md text-base text-wood-300">{f.success.text}</p>
                  <button onClick={resetForm} className="btn-secondary mt-2">
                    {f.success.again}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="flex flex-col gap-6"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={f.firstName} error={errors.firstName && f.errors.required}>
                      <div className="relative">
                        <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood-500" />
                        <input
                          className={`${fieldClass} pl-11`}
                          {...register("firstName", { required: true })}
                        />
                      </div>
                    </Field>
                    <Field label={f.lastName} error={errors.lastName && f.errors.required}>
                      <input className={fieldClass} {...register("lastName", { required: true })} />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={f.email} error={errors.email && (errors.email.type === "pattern" ? f.errors.email : f.errors.required)}>
                      <div className="relative">
                        <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood-500" />
                        <input
                          type="email"
                          className={`${fieldClass} pl-11`}
                          {...register("email", {
                            required: true,
                            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          })}
                        />
                      </div>
                    </Field>
                    <Field label={f.phone} error={errors.phone && f.errors.required}>
                      <div className="relative">
                        <Phone size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood-500" />
                        <input className={`${fieldClass} pl-11`} {...register("phone", { required: true })} />
                      </div>
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={f.checkIn} error={errors.checkIn && f.errors.required}>
                      <div className="relative">
                        <CalendarRange size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood-500" />
                        <input type="date" className={`${fieldClass} pl-11`} {...register("checkIn", { required: true })} />
                      </div>
                    </Field>
                    <Field
                      label={f.checkOut}
                      error={
                        errors.checkOut &&
                        (errors.checkOut.type === "validate" ? f.errors.dates : f.errors.required)
                      }
                    >
                      <div className="relative">
                        <CalendarRange size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood-500" />
                        <input
                          type="date"
                          className={`${fieldClass} pl-11`}
                          {...register("checkOut", {
                            required: true,
                            validate: (value) => !checkIn || !value || value > checkIn,
                          })}
                        />
                      </div>
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={f.roomType} error={errors.roomType && f.errors.required}>
                      <select className={fieldClass} defaultValue="" {...register("roomType", { required: true })}>
                        <option value="" disabled>
                          {f.roomTypePlaceholder}
                        </option>
                        {t.rooms.items.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label={f.guests} error={errors.guests && f.errors.required}>
                      <div className="relative">
                        <Users size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood-500" />
                        <select
                          className={`${fieldClass} pl-11`}
                          defaultValue=""
                          {...register("guests", { required: true })}
                        >
                          <option value="" disabled>
                            —
                          </option>
                          {f.guestsOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Field>
                  </div>

                  <Field label={f.specialRequests}>
                    <textarea
                      rows={4}
                      placeholder={f.specialRequestsPlaceholder}
                      className={`${fieldClass} resize-none`}
                      {...register("specialRequests")}
                    />
                  </Field>

                  <button type="submit" disabled={isSubmitting} className="btn-primary mt-2 w-full sm:w-auto sm:self-start">
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> {f.submitting}
                      </>
                    ) : (
                      f.submit
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
