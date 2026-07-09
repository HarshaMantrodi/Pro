"use client";

import Link from "next/link";
import { Phone, Send } from "lucide-react";
import { SITE } from "@/lib/data";
import Reveal from "./ui/Reveal";
import WhatsAppIcon from "./ui/WhatsAppIcon";

export default function CTA() {
  return (
    <section className="relative bg-white px-5 pb-8 md:px-10">
      <Reveal>
        <div className="dark-fixed container-x relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy via-[#0c2a7a] to-primary py-20 shadow-float">
          <div className="bg-grid-dark absolute inset-0 opacity-50" aria-hidden />
          <div className="absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-accent/30 blur-[100px]" aria-hidden />
          <div className="absolute -bottom-24 -right-16 h-80 w-80 animate-blob rounded-full bg-primary/40 blur-[110px] [animation-delay:-7s]" aria-hidden />

          <div className="relative flex flex-col items-center gap-8 px-6 text-center">
            <span className="grid h-16 w-16 animate-float place-items-center rounded-2xl bg-white/10 text-white backdrop-blur">
              <Send size={26} />
            </span>
            <h2 className="max-w-3xl text-4xl font-bold text-white md:text-6xl">
              Ready to Grow?
            </h2>
            <p className="max-w-xl text-lg text-blue-100/85">
              Let&rsquo;s build something amazing together. Book a free strategy call and
              get a growth roadmap for your brand — no strings attached.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
              <Link href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="btn btn-white group">
                <Phone size={17} />
                Schedule a Call
              </Link>
              <Link
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-dark group"
              >
                <WhatsAppIcon size={17} />
                WhatsApp Us
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
