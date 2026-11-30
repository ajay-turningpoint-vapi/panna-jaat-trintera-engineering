import { Link } from "react-router-dom";
import { CheckCircle2, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BeforeAfter } from "@/components/BeforeAfter";
import { locations, locationLabel } from "@/lib/locations";

/* Area-specific section shown on /office-workstations/:slug (inside the home page layout). */
export function LocationProjects({ location: loc }) {
  const label = locationLabel(loc);
  const others = locations.filter((l) => l.slug !== loc.slug);

  return (
    <section id="area-projects" className="relative py-16 md:py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
            Completed in {loc.area}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-[1.0] text-balance">
            Our projects in <span className="text-accent-blue">{label}.</span>
          </h2>
        </Reveal>

        <div className="mt-10 space-y-8">
          {loc.projects.map((p) => (
            <Reveal key={p.client}>
              <article className="rounded-2xl border border-border bg-white p-6 md:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent-blue" />
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-ink">{p.client}</h3>
                    <div className="mt-1 text-xs uppercase tracking-widest text-steel">
                      {p.sector} · {label}
                    </div>
                    {p.details && <p className="mt-3 text-sm text-steel leading-relaxed max-w-3xl">{p.details}</p>}
                  </div>
                </div>
                {p.before && p.after && (
                  <div className="mt-6">
                    <BeforeAfter before={p.before} after={p.after} />
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <div className="text-xs uppercase tracking-[0.3em] text-steel font-semibold">Other areas we have delivered to</div>
          <div className="mt-4 flex flex-wrap gap-2">
            {others.map((l) => (
              <Link
                key={l.slug}
                to={`/office-workstations/${l.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-sm text-ink hover:border-accent-blue hover:text-accent-blue transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" /> {locationLabel(l)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
