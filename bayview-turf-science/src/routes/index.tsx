import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { images, services, testimonials, videoId } from "@/lib/site";
import { ConsultCta } from "@/components/site/PageIntro";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay View Turf Specialists — Science-Based Turf & Plant Health" },
      { name: "description", content: "Agronomic turf and plant health care for private estates, fine residences and institutional grounds. Programs built on soil, tissue and water analysis." },
      { property: "og:title", content: "Bay View Turf Specialists" },
      { property: "og:description", content: "Science-based turf and plant health care for estates and institutional grounds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const method = [
  { n: "01", t: "Analyze", d: "Soil, tissue and water testing establish exactly what your site has — and what it lacks." },
  { n: "02", t: "Prescribe", d: "A degree-backed agronomist builds a program specific to your soil, turf variety and exposure." },
  { n: "03", t: "Apply", d: "Precise, timed applications of professional-grade inputs, delivered when the plant can use them." },
  { n: "04", t: "Monitor", d: "Ongoing observation through the season, with the program adjusted as conditions change." },
];

function Index() {
  return (
    <>
      <section className="relative">
        <div className="relative h-[78svh] min-h-[520px] w-full overflow-hidden md:h-[88svh]">
          <img src={images.waterfront} alt="Striped waterfront estate lawn above the bay" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-forest/90 via-forest/35 to-forest/10" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 text-forest-foreground md:px-10 md:pb-20">
            <p className="eyebrow text-accent">Turf & Plant Health Specialists</p>
            <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] md:text-8xl">
              The science behind <em className="font-normal">exceptional</em> grounds.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-forest-foreground/80 md:text-lg">
              Dependable, predictable agronomic care for private estates, fine residences and institutional properties.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="rounded-sm bg-background px-7 py-4 text-center text-sm font-medium text-foreground transition-colors hover:bg-accent">
                Request a Consultation
              </Link>
              <Link to="/approach" className="rounded-sm border border-forest-foreground/40 px-7 py-4 text-center text-sm font-medium text-forest-foreground transition-colors hover:bg-forest-foreground/10">
                Our Scientific Approach
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.3fr] md:gap-20 md:px-10 md:py-32">
        <div className="flex flex-col gap-6">
          <p className="eyebrow text-primary">A specialist, not a landscaper</p>
          <img src={images.lawnA} alt="Manicured residential lawn" loading="lazy" className="aspect-[4/3] w-full rounded-sm object-cover" />
        </div>
        <div>
          <h2 className="text-4xl leading-tight md:text-5xl">Healthy turf is the result of data, discipline and timing — not guesswork.</h2>
          <p className="mt-7 text-lg leading-relaxed text-muted-foreground">
            Every property is unique. We focus exclusively on the health of turf and plants: nutrition, soil biology, pest and disease pressure, and the cultural practices that hold it all together. The result is grounds that look considered, season after season.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center md:gap-16">
            <div>
              <p className="eyebrow text-primary">The Scientific Approach</p>
              <h2 className="mt-5 text-4xl leading-tight md:text-5xl">Agronomy first. Every decision backed by data.</h2>
              <ul className="mt-10 space-y-7">
                {[
                  ["Agronomic Solutions", "Tissue, water and soil analysis for your specific location provides the data behind every program."],
                  ["Plant Health Practices", "Balanced plant nutrition builds turf and plantings that resist environmental stress."],
                  ["Plant Protection", "Professional-grade products targeted precisely to the problem areas when pressure rises."],
                ].map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t border-border pt-6">
                    <span className="font-serif text-lg text-primary">0{i + 1}</span>
                    <div>
                      <h3 className="text-2xl">{t}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <figure>
              <div className="aspect-video w-full overflow-hidden rounded-sm bg-forest shadow-2xl">
                <iframe
                  className="size-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title="A Love for the Science of Growing Gorgeous Grass — Alex Cembalisty"
                  loading="lazy"
                  allow="accelerometer; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <figcaption className="mt-4 text-sm text-muted-foreground">A Love for the Science of Growing Gorgeous Grass — a profile of founder Alex Cembalisty.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="eyebrow text-accent">The Method</p>
              <h2 className="mt-5 max-w-2xl text-4xl leading-tight md:text-6xl">Four disciplined steps, every property.</h2>
            </div>
            <Link to="/approach" className="inline-flex items-center gap-2 text-sm text-forest-foreground/80 hover:text-forest-foreground">
              Read about our approach <ArrowRight className="size-4" />
            </Link>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-sm bg-forest-foreground/15 md:grid-cols-4">
            {method.map((m) => (
              <li key={m.n} className="bg-forest p-7 md:p-9">
                <span className="font-serif text-xl text-accent">{m.n}</span>
                <h3 className="mt-8 text-3xl">{m.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-forest-foreground/70">{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow text-primary">Services</p>
            <h2 className="mt-5 text-4xl md:text-6xl">Comprehensive care, precisely applied.</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-primary hover:text-forest">
            All services <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-14 grid border-t border-border md:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="border-b border-border py-8 md:px-8 md:py-10 md:[&:nth-child(3n+1)]:pl-0 md:[&:not(:nth-child(3n))]:border-r">
              <h3 className="text-2xl md:text-3xl">{s.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.lead}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <img src={images.grounds} alt="Mature trees and hydrangeas along a maintained estate lawn" loading="lazy" className="aspect-[4/3] w-full rounded-sm object-cover md:aspect-auto md:h-full" />
          <div className="grid gap-4">
            <img src={images.lawnA} alt="Manicured residential lawn" loading="lazy" className="aspect-[16/10] w-full rounded-sm object-cover" />
            <img src={images.lawnB} alt="Healthy turf on a private property" loading="lazy" className="aspect-[16/10] w-full rounded-sm object-cover" />
          </div>
        </div>
        <div className="grid gap-8 py-14 md:grid-cols-3 md:py-20">
          {[
            ["Private Estates", "Expansive grounds held to a consistent, exacting standard."],
            ["Fine Residences", "Lawns and plantings cared for with the attention of a private property manager."],
            ["Institutional & Athletic", "Campuses, sports fields and commercial grounds that must perform under use."],
          ].map(([t, d]) => (
            <div key={t}>
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <p className="eyebrow text-primary">Client Perspective</p>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name}>
                <blockquote className="font-serif text-2xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-muted-foreground">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
