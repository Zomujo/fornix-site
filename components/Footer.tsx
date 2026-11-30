import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Equip & supply",
    links: [
      ["/services/medical-equipment", "Medical equipment"],
      ["/services/clinical-engineering", "Maintenance & repair"],
      ["/services/diagnostics-laboratory", "Diagnostics & lab"],
      ["/services/supply-chain", "Supply chain"],
      ["/services/infrastructure", "Infrastructure"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/products", "Fornix Link & Fornix AI"],
      ["/about", "About Fornix"],
      ["/about#careers", "Careers"],
      ["/contact", "Request a quote"],
      ["/support", "Report a fault"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-[#a9b9bf]">
      <div className="wrap pt-20 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <Logo inverted />
            <p className="m-0 max-w-[300px] text-sm leading-relaxed">
              Integrated healthcare infrastructure, technology &amp; services. Accra, Ghana.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-3 text-sm">
              <span className="label text-mint">{c.title}</span>
              {c.links.map(([href, label]) => (
                <Link key={href} href={href} className="text-[#d6e1e4] hover:text-mint">
                  {label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-3 text-sm">
            <span className="label text-mint">Reach us</span>
            <span>{site.address}</span>
            <a href={site.phoneHref} className="text-[#d6e1e4] hover:text-mint">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="text-[#d6e1e4] hover:text-mint">{site.email}</a>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-[#23404d] pt-6 text-[13px]">
          <span>© {new Date().getFullYear()} Fornix. All rights reserved.</span>
          <span className="flex gap-5"><a href={site.social.linkedin} className="hover:text-mint">LinkedIn</a><a href={site.social.instagram} className="hover:text-mint">Instagram</a></span>
        </div>
      </div>
    </footer>
  );
}
