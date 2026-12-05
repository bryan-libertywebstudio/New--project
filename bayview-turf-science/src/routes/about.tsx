import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/site";
import { ConsultCta, PageIntro } from "@/components/site/PageIntro";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Bay View Turf Specialists" },
      { name: "description", content: "Bay View Turf Specialists, founded by Alex Cembalisty, brings a love for the science of turf to every property." },
      { property: "og:title", content: "Our Story — Bay View Turf Specialists" },
      { property: "og:description", content: "Bay View Turf Specialists, founded by Alex Cembalisty, brings a love for the science of turf to every property." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro eyebrow="Our Story" title="A love for the science of growing exceptional turf.">
        <p>Bay View Turf Specialists was built on a simple conviction: beautiful grounds come from understanding the plant, the soil and the site — and caring for them with discipline.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-2 md:gap-20 md:px-10 md:pb-28">
        <img src={images.truck} alt="Bay View Turf Specialists service truck among irises" fetchPriority="high" className="aspect-[4/3] w-full rounded-sm object-cover" />
        <div className="flex flex-col justify-center">
          <p className="eyebrow text-primary">Founder</p>
          <h2 className="mt-4 text-4xl">Alex Cembalisty</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Clients describe Alex's knowledge as second to none. Our degree-backed team brings the same agronomic rigour used on golf courses and sports fields to private estates, residences and institutional grounds.
          </p>
          <div className="mt-8 aspect-video w-full overflow-hidden rounded-sm bg-muted">
            <iframe
              className="size-full"
              src="https://www.youtube-nocookie.com/embed/2WV0mFfi-CY"
              title="A Love for the Science of Growing Gorgeous Grass — Alex Cembalisty"
              loading="lazy"
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>
      <ConsultCta />
    </>
  );
}
