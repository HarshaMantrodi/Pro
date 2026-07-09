"use client";

import { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import { PROJECTS } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Projects() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="projects" className="section-pad relative overflow-hidden bg-white">
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" aria-hidden />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Featured Projects"
            title="Digital Products We're"
            highlight="Proud Of"
            description="A selection of platforms, products and campaigns we've shipped for ambitious brands."
          />
          <Reveal delay={0.2} className="mb-16 hidden gap-3 md:flex">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous project"
              className="grid h-12 w-12 place-items-center rounded-full border border-navy/10 bg-white text-navy transition-all duration-300 hover:border-primary hover:bg-primary hover:text-[#fff] hover:shadow-glow"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next project"
              className="grid h-12 w-12 place-items-center rounded-full border border-navy/10 bg-white text-navy transition-all duration-300 hover:border-primary hover:bg-primary hover:text-[#fff] hover:shadow-glow"
            >
              <ChevronRight size={20} />
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(s) => (swiperRef.current = s)}
            spaceBetween={28}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.4 },
              900: { slidesPerView: 2.2 },
              1280: { slidesPerView: 2.8 },
            }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            loop
            className="!overflow-visible !pb-14"
          >
            {PROJECTS.map((project) => (
              <SwiperSlide key={project.name} className="h-auto">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/5 bg-white shadow-[0_4px_24px_-8px_rgba(8,27,90,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-float">
                  {/* Visual */}
                  <div className={`dark-fixed relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                    <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden />
                    <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
                      <div className="glass-dark flex flex-col items-center gap-2 rounded-2xl px-8 py-6">
                        <Globe className="text-white/80" size={26} />
                        <p className="font-heading text-2xl font-bold tracking-wide text-white">
                          {project.name}
                        </p>
                      </div>
                    </div>
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex grow flex-col p-7">
                    <p className="text-[15px] leading-relaxed text-muted">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-primary/15 bg-primary/[0.06] px-3 py-1 text-xs font-medium text-primary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={project.href}
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary transition-colors hover:text-navy"
                    >
                      Visit Project
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
