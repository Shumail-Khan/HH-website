import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { mainNav, siteConfig, type CompanyInfo } from "@/config/site";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

const serviceLinks = [
  "Residential Construction",
  "Commercial Construction",
  "Architectural Design",
  "Real Estate Development",
  "Turnkey Solutions",
];

export function Footer({ company }: { company: CompanyInfo }) {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-x-8 sm:gap-y-12 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="col-span-2 min-w-0 lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            {siteConfig.description}
          </p>
          <SocialLinks company={company} className="mt-6" />
        </div>

        <div className="min-w-0 lg:col-span-2">
          <h2 className="mb-5 text-xs font-semibold tracking-[0.16em] text-white uppercase sm:text-sm sm:tracking-[0.18em]">Company</h2>
          <ul className="space-y-3 text-[15px]">
            {mainNav.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className="transition hover:text-gold">
                Request a Quote
              </Link>
            </li>
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-3">
          <h2 className="mb-5 text-xs font-semibold tracking-[0.16em] text-white uppercase sm:text-sm sm:tracking-[0.18em]">Services</h2>
          <ul className="space-y-3 text-[15px]">
            {serviceLinks.map((s) => (
              <li key={s}>
                <Link href="/services" className="transition hover:text-gold">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 min-w-0 lg:col-span-3">
          <h2 className="mb-5 text-xs font-semibold tracking-[0.16em] text-white uppercase sm:text-sm sm:tracking-[0.18em]">Get in Touch</h2>
          <ul className="space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span className="min-w-0 break-words">{company.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span className="flex min-w-0 flex-col gap-1">
                {[...new Set([company.phone, company.phoneAlt].filter(Boolean))].map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="break-words transition hover:text-gold">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <a href={`mailto:${company.email}`} className="break-all transition hover:text-gold">
                {company.email}
              </a>
            </li>
            {company.hours && (
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>{company.hours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-center text-sm md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-white/50 md:justify-end">
            {siteConfig.tagline}
            <Link href="/admin/login" className="text-white/40 underline-offset-4 transition hover:text-gold hover:underline">
              Owner login
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
