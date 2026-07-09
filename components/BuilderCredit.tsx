import Link from "next/link";
import { Github, Linkedin, Globe, Mail, Phone } from "lucide-react";
import { BUILDER } from "@/lib/data";

const LINKS = [
  { label: "Portfolio", href: BUILDER.website, icon: Globe },
  { label: "GitHub", href: BUILDER.github, icon: Github },
  { label: "LinkedIn", href: BUILDER.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${BUILDER.email}`, icon: Mail },
  { label: BUILDER.phone, href: `tel:${BUILDER.phone.replace(/\s/g, "")}`, icon: Phone },
];

export default function BuilderCredit() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent font-heading text-sm font-bold text-[#fff] shadow-glow">
            HM
          </span>
          <div>
            <p className="text-sm font-bold text-white">Built by {BUILDER.name}</p>
            <p className="mt-0.5 text-xs text-blue-100/60">
              The engineer behind this build — {BUILDER.role}
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap items-center gap-2">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <Link
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-blue-100/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-primary/25 hover:text-white"
              >
                <Icon size={12} className="text-accent" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
