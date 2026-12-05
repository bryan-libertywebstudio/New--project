import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { contact } from "@/lib/site";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-14 pt-16 md:px-10 md:pb-20 md:pt-28">
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] md:text-7xl">{title}</h1>
      {children && <div className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
    </section>
  );
}

export function ConsultCta() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.5fr_1fr] md:items-end md:px-10 md:py-28">
        <div>
          <p className="eyebrow text-primary">Begin with an assessment</p>
          <h2 className="mt-5 text-4xl leading-tight md:text-6xl">Every program starts with understanding the site.</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-start">
          <Link to="/contact" className="rounded-sm bg-primary px-7 py-4 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-forest">
            Request a Consultation
          </Link>
          <a href={contact.phoneHref} className="px-1 py-3 text-center text-sm text-muted-foreground hover:text-primary">
            Or call {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
