import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="relative overflow-hidden bg-wood-900/40 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-amber-500/5 blur-3xl" />

      <div className="container-padded flex flex-col gap-14">
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          subtitle={t.testimonials.subtitle}
        />

        <Reveal direction="up">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            grabCursor
            touchRatio={1.1}
            autoplay={{ delay: 5500, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".testimonials-pagination" }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
            className="!pb-4"
          >
            {t.testimonials.items.map((review) => (
              <SwiperSlide key={review.name + review.date} className="!h-auto">
                <div className="flex h-full flex-col gap-5 rounded-3xl border border-wood-800 bg-wood-950/60 p-7 sm:p-8">
                  <Quote className="text-amber-400/70" size={28} />
                  <p className="font-serif text-lg leading-relaxed text-wood-200/90">“{review.quote}”</p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-3 border-t border-wood-800">
                    <div className="flex flex-col">
                      <span className="font-display text-base text-wood-50">{review.name}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-wood-400">
                        {review.origin} · {review.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-wood-700"}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonials-pagination mt-8 flex justify-center gap-2 [&_.swiper-pagination-bullet]:h-2 [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-wood-700 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet-active]:bg-amber-400" />
        </Reveal>
      </div>
    </section>
  );
}
