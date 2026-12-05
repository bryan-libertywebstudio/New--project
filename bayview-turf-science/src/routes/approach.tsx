import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { ConsultCta, PageIntro } from "@/components/site/PageIntro";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: "Our Scientific Approach — Bay View Turf Specialists" },
      { name: "description", content: "Soil, tissue and water analysis guide every turf and plant health program we design." },
      { property: "og:title", content: "Our Scientific Approach — Bay View Turf Specialists" },
      { property: "og:description", content: "Soil, tissue and water analysis guide every turf and plant health program we design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Approach,
});

const pillars = [
  { t: "Agronomic Analysis", d: "Analysis of tissue, water and soil for your specific location provides the data needed to develop agronomic solutions. We measure before we prescribe." },
  { t: "Plant Health Practices", d: "Healthy plants resist environmental stress better. Programs centre on balanced plant nutrition and the cultural practices — mowing, irrigation, light — that support it." },
  { t: "Plant Protection", d: "When environmental stressors rise, turf comes under pressure. Professional-grade protection products are targeted to the specific problem areas, not applied indiscriminately." },
];

function Approach() {
  return (
    <>
      <PageIntro eyebrow="Our Approach" title="Measured first. Treated precisely.">
        <p>Your lawn has specific needs that must be met for it to thrive. After a degree-backed professional completes a full site analysis, we build a program that gives your turf exactly what it needs, at the right time.</p>
      </PageIntro>
      <img src={images.lawnC} alt="Treated lawn on a client property" fetchPriority="high" className="mx-auto aspect-[16/9] w-full max-w-7xl object-cover md:aspect-[21/9] md:rounded-sm" />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 md:grid-cols-3 md:gap-16">
          {pillars.map((p, i) => (
            <div key={p.t} className="border-t border-foreground/80 pt-6">
              <span className="font-serif text-lg text-primary">0{i + 1}</span>
              <h2 className="mt-4 text-3xl">{p.t}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-forest text-forest-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:gap-20 md:px-10 md:py-28">
          <div>
            <p className="eyebrow text-accent">Professional-grade fertility</p>
            <h2 className="mt-5 text-4xl leading-tight md:text-5xl">A six-step program proven at the highest levels.</h2>
          </div>
          <p className="text-lg leading-relaxed text-forest-foreground/75">
            Our six-step professional turfgrass fertilization program is proven on golf courses, sports fields and estates around the world. We use a science-based fertilizer that delivers the results professionals demand — applied in sequence with the growth cycle of your turf.
          </p>
        </div>
      </section>
      <ConsultCta />
    </>
  );
}
