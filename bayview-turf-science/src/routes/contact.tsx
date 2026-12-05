import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { contact } from "@/lib/site";
import { PageIntro } from "@/components/site/PageIntro";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Request a Consultation — Bay View Turf Specialists" },
      { name: "description", content: "Schedule a site assessment with Bay View Turf Specialists for your estate, residence or institutional property." },
      { property: "og:title", content: "Request a Consultation — Bay View Turf Specialists" },
      { property: "og:description", content: "Schedule a site assessment for your property." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const field = "mt-2 w-full rounded-sm border border-input bg-card px-4 py-3.5 text-base outline-hidden transition-colors focus:border-primary";

function Contact() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const body = `Name: ${get("name")}\nPhone: ${get("phone")}\nEmail: ${get("email")}\nProperty type: ${get("type")}\nLocation: ${get("location")}\n\n${get("message")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Consultation request — " + get("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <>
      <PageIntro eyebrow="Consultation" title="Begin with a site assessment.">
        <p>Tell us about your property. We will follow up to arrange an on-site evaluation and discuss a program suited to it.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 md:grid-cols-[1.5fr_1fr] md:gap-20 md:px-10">
        <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
          <label className="text-sm font-medium">Full name<input name="name" required autoComplete="name" className={field} /></label>
          <label className="text-sm font-medium">Phone<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
          <label className="text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
          <label className="text-sm font-medium">Property type
            <select name="type" className={field} defaultValue="Private residence">
              <option>Private residence</option>
              <option>Estate</option>
              <option>Institutional / commercial</option>
              <option>Athletic field</option>
            </select>
          </label>
          <label className="text-sm font-medium sm:col-span-2">Town / location<input name="location" className={field} /></label>
          <label className="text-sm font-medium sm:col-span-2">About the property<textarea name="message" rows={5} className={field} /></label>
          <div className="sm:col-span-2">
            <button type="submit" className="w-full rounded-sm bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-forest sm:w-auto">
              Send Request
            </button>
            {sent && <p className="mt-4 text-sm text-muted-foreground" role="status">Your email app should open with the request ready to send.</p>}
          </div>
        </form>
        <aside className="space-y-10 border-t border-border pt-10 md:border-l md:border-t-0 md:pl-12 md:pt-0">
          <div>
            <p className="eyebrow text-primary">Telephone</p>
            <a href={contact.phoneHref} className="mt-3 block font-serif text-3xl hover:text-primary">{contact.phone}</a>
          </div>
          <div>
            <p className="eyebrow text-primary">Email</p>
            <a href={`mailto:${contact.email}`} className="mt-3 block break-all font-serif text-2xl hover:text-primary">{contact.email}</a>
          </div>
        </aside>
      </section>
    </>
  );
}
