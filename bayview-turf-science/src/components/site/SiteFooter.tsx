import { Link } from "@tanstack/react-router";
import { contact, nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10 md:py-20">
        <div>
          <p className="font-serif text-3xl leading-tight">Bay View Turf Specialists</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest-foreground/65">
            Agronomic turf and plant health care for private estates, residences and institutional grounds.
          </p>
        </div>
        <div>
          <p className="eyebrow text-accent">Navigate</p>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-forest-foreground/80 hover:text-forest-foreground">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Contact</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href={contact.phoneHref} className="text-forest-foreground/80 hover:text-forest-foreground">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="text-forest-foreground/80 hover:text-forest-foreground">{contact.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-forest-foreground/50 md:px-10">© {new Date().getFullYear()} Bay View Turf Specialists</p>
      </div>
    </footer>
  );
}
