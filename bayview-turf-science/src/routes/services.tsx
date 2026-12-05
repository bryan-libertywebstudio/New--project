import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/lib/site";
import { ConsultCta, PageIntro } from "@/components/site/PageIntro";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Bay View Turf Specialists" },
      { name: "description", content: "Turf health programs, fertilization, disease and weed control, aeration, seeding and lawn renovation." },
      { property: "og:title", content: "Services — Bay View Turf Specialists" },
      { property: "og:description", content: "Turf health programs, fertilization, disease and weed control, aeration, seeding and lawn renovation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Specialized programs for considered results.">
        <p>Each service is part of one integrated plan for the health of your property, prescribed from analysis and delivered by trained professionals.</p>
      </PageIntro>
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-10 md:pb-28">
        <ul className="border-t border-border">
          {services.map((s, i) => (
            <li key={s.name} className="grid gap-3 border-b border-border py-10 md:grid-cols-[80px_1fr_1.3fr] md:gap-10 md:py-14">
              <span className="font-serif text-lg text-primary">0{i + 1}</span>
              <div>
                <h2 className="text-3xl md:text-4xl">{s.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{s.lead}</p>
              </div>
              <p className="leading-relaxed text-foreground/80">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <ConsultCta />
    </>
  );
}
