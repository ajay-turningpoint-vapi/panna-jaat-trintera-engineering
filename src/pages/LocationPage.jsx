import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { LegalLinks } from "@/components/LegalLinks";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { products } from "@/lib/products";
import { getLocation, locations, locationLabel } from "@/lib/locations";
import { useSeo, SITE_URL } from "@/lib/seo";

const FEATURED = [
  "linear-modular-workstation",
  "l-type-modular-workstation",
  "sharing-workstation-c-leg",
  "linear-modular-workstation-glass",
  "cabin-table",
  "round-meeting-table",
];

/* Same background treatment as the home page hero: photo, gradient, blueprint grid, parallax */
function HeroBackground({ src, alt, targetRef }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start start", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]), { stiffness: 100, damping: 30 });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  return (
    <motion.div style={{ scale, y }} className="absolute inset-0">
      <img src={src} alt={alt} className="h-full w-full object-cover opacity-60" loading="eager" decoding="async" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />
      <div className="absolute inset-0 blueprint-bg opacity-35" />
    </motion.div>
  );
}

export default function LocationPage() {
  const heroRef = useRef(null);
  const { slug } = useParams();
  const loc = getLocation(slug);
  const label = loc ? locationLabel(loc) : "";
  const clients = loc ? loc.projects.map((p) => p.client).join(" and ") : "";

  useSeo({
    title: loc
      ? `Modular Office Workstations in ${label} | Trinetra Engineering`
      : "Location not found | Trinetra Engineering",
    description: loc
      ? `Modular office workstations, cabin tables and meeting tables for offices in ${label}. Factory-direct from Vasai East, installed by our own team. Projects include ${clients}.`
      : undefined,
    keywords: loc
      ? [`office workstation ${loc.area}`, `modular workstation ${loc.area}`, `office furniture manufacturer ${loc.area}`, `office cabin table ${loc.area}`, `workstation table for office ${loc.area}`]
      : undefined,
    path: `/office-workstations/${slug}`,
    jsonLd: loc && {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Modular office workstation manufacturing and installation",
      name: `Modular Office Workstations in ${label}`,
      provider: { "@type": "LocalBusiness", name: "Trinetra Engineering", url: SITE_URL, telephone: "+91-9975671961" },
      areaServed: { "@type": "Place", name: `${loc.area}, ${loc.region}` },
      url: `${SITE_URL}/office-workstations/${loc.slug}`,
    },
  });

  if (!loc) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-3xl font-bold text-ink">Location not found</h1>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 text-accent-blue hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
        </div>
      </div>
    );
  }

  const featured = FEATURED.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  const others = locations.filter((l) => l.slug !== loc.slug);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link to="/"><Logo titleColor="var(--ink)" /></Link>
          <a href="#inquire" className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-4 py-2 text-sm font-semibold hover:bg-accent-blue transition-colors">
            Request Quote <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[80svh] flex items-end bg-ink text-white px-6 pt-24 pb-16 md:pb-24 overflow-hidden">
        <HeroBackground src={loc.heroImage ?? "/hero.jpg"} alt={`Modular office workstations by Trinetra Engineering for ${label}`} targetRef={heroRef} />
        <div className="relative mx-auto max-w-7xl w-full">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-white/50">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span>Office workstations in {loc.area}</span>
          </nav>
          <Reveal>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80 border border-white/15">
              <MapPin className="h-3 w-3 text-accent-blue" /> {loc.area}, {loc.region}
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[0.95] text-balance">
              Modular Office Workstations in <span className="text-accent-blue">{label}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed">{loc.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#inquire" className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-5 py-3 text-sm font-semibold hover:bg-white hover:text-ink transition-colors">
                Get a quote for {loc.area} <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="tel:+919975671961" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:border-accent-blue transition-colors">
                <Phone className="h-4 w-4" /> +91 99756 71961
              </a>
              <a
                href={`https://wa.me/919975671961?text=${encodeURIComponent(`Hi Trinetra Engineering, I need office workstations in ${label}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 px-5 py-3 text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/10 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects in this area */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">Completed in {loc.area}</div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink">Our projects in {label}</h2>
          <div className="mt-8 space-y-10">
            {loc.projects.map((p) => (
              <Reveal key={p.client}>
                <article className="rounded-2xl border border-border bg-white p-6 md:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent-blue" />
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-ink">{p.client}</h3>
                      <div className="mt-1 text-xs uppercase tracking-widest text-steel">{p.sector} · {label}</div>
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
        </div>
      </section>

      {/* Why us */}
      <section className="px-6 py-16 bg-muted">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-3">
          {[
            { t: "Made at our own factory", d: `Every workstation for your ${loc.area} office is cut, bent, welded and powder coated at our Vasai East factory. No middlemen.` },
            { t: "Built to your floor plan", d: "We plan the layout with you and build to your dimensions, finish and seat count, with cable management built in." },
            { t: "Installed by our own team", d: `Our factory-trained crew delivers and installs on site in ${loc.area}. One team is responsible from fabrication to handover.` },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-border bg-white p-6">
              <h3 className="text-base font-bold text-ink">{x.t}</h3>
              <p className="mt-2 text-sm text-steel leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-ink">Workstations and tables we make for {loc.area} offices</h2>
          <p className="mt-3 text-sm text-steel">Product photos are from our catalogue.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <Link key={p.slug} to={`/products/${p.slug}`} className="group rounded-2xl overflow-hidden border border-border bg-white hover:border-accent-blue transition-colors">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={p.img} alt={`${p.name} for offices in ${loc.area}`} loading="lazy" decoding="async" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-ink">{p.name}</h3>
                  <p className="mt-1 text-xs text-steel line-clamp-2">{p.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/products" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:underline">
            See all products <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Enquiry */}
      <section id="inquire" className="px-6 py-16 md:py-20 bg-muted">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-ink text-center">Get a quote for your {loc.area} office</h2>
          <p className="mt-3 text-center text-sm text-steel">Tell us your seat count and floor size. We reply within one working day.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Other areas */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-lg font-bold text-ink">Other areas we have delivered to</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {others.map((l) => (
              <Link key={l.slug} to={`/office-workstations/${l.slug}`} className="rounded-full border border-border px-4 py-2 text-sm text-ink hover:border-accent-blue hover:text-accent-blue">
                {locationLabel(l)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-ink text-white/60 py-8 px-6 text-sm">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Trinetra Engineering — Vasai East, Maharashtra</span>
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}
