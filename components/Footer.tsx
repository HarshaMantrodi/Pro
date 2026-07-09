import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  QrCode,
} from "lucide-react";
import { SITE, SERVICES, NAV_LINKS } from "@/lib/data";
import BuilderCredit from "./BuilderCredit";
import WhatsAppIcon from "./ui/WhatsAppIcon";

const INDUSTRIES = ["Healthcare", "Education", "Real Estate", "Retail", "Startups", "Corporate"];

const SOCIALS = [
  { label: "WhatsApp", href: SITE.whatsapp, icon: WhatsAppIcon },
  { label: "Facebook", href: SITE.socials.facebook, icon: Facebook },
  { label: "Instagram", href: SITE.socials.instagram, icon: Instagram },
  { label: "LinkedIn", href: SITE.socials.linkedin, icon: Linkedin },
  { label: "Twitter / X", href: SITE.socials.twitter, icon: Twitter },
  { label: "YouTube", href: SITE.socials.youtube, icon: Youtube },
];

export default function Footer() {
  return (
    <footer id="contact" className="dark-fixed relative overflow-hidden bg-navy-deep text-blue-100/70">
      <div className="bg-grid-dark absolute inset-0 opacity-40" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <div className="inline-block rounded-2xl bg-white/95 p-3">
              <Image src="/logo.svg" alt="PROVARD" width={190} height={47} className="h-10 w-auto" />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed">
              We build businesses and drive growth through innovative digital solutions
              that make an impact. {SITE.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-blue-100/80 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-primary hover:text-white hover:shadow-glow"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors duration-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services + Industries */}
          <nav aria-label="Services">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-white">
              Services
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href="#services" className="transition-colors duration-300 hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-heading text-sm font-bold uppercase tracking-[0.2em] text-white">
              Industries
            </h3>
            <p className="mt-4 text-sm leading-relaxed">{INDUSTRIES.join(" · ")}</p>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-white">
              Contact Us
            </h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <Link
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone size={15} className="text-accent" /> {SITE.phone}
                </Link>
              </li>
              <li>
                <Link
                  href={`tel:${SITE.phone2.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone size={15} className="text-accent" /> {SITE.phone2}
                </Link>
              </li>
              <li>
                <Link
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail size={15} className="text-accent" /> {SITE.email}
                </Link>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-accent" /> {SITE.address}
              </li>
            </ul>
            <div className="mt-7 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="grid h-16 w-16 place-items-center rounded-xl bg-white text-navy">
                <QrCode size={36} />
              </span>
              <p className="text-xs leading-relaxed">
                Scan to save our contact
                <br />
                <span className="text-white">and start a conversation.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <BuilderCredit />
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-7 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} PROVARD. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
