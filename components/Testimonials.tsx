"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Testimonials() {
  return (
    <section className="section-pad relative overflow-hidden bg-mist" id="blog">
      <div className="absolute -left-32 top-32 h-80 w-80 rounded-full bg-primary/10 blur-[110px]" aria-hidden />
      <div className="absolute -right-32 bottom-16 h-80 w-80 rounded-full bg-accent/10 blur-[110px]" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="What Our Clients Say"
          title="Trusted by Clients,"
          highlight="Proven by Results"
        />

        <Reveal>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={28}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1180: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            loop
            className="!pb-14"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <figure className="glass relative flex h-full flex-col rounded-3xl p-8 shadow-float transition-transform duration-500 hover:-translate-y-2">
                  <Quote className="absolute right-7 top-7 text-primary/15" size={44} aria-hidden />
                  <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote className="mt-5 grow text-[15px] leading-relaxed text-ink/80">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3.5">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-navy-deep font-heading text-sm font-bold text-[#fff] shadow-glow">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-navy">{t.name}</p>
                      <p className="text-xs text-muted">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
