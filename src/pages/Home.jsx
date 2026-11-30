import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useCallback } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  Settings2,
  Wrench,
  Hammer,
  Cog,
  Paintbrush,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Building2,
  Factory,
  Layers,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Reveal, SplitText } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { CaseStudies } from "@/components/CaseStudies";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ComparisonMatrix } from "@/components/ComparisonMatrix";
import { AssetVault } from "@/components/AssetVault";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { AnimatedGradientText } from "@/components/ui/AnimatedGradientText";
import DynamicWaves from "@/components/ui/DynamicWaves";
import { useSeo, SITE_URL } from "@/lib/seo";
import { LocationProjects } from "@/components/LocationProjects";
import { LegalLinks } from "@/components/LegalLinks";
import { locations, locationLabel, locationSeo } from "@/lib/locations";
import { products } from "@/lib/products";
import { CircularServices } from "@/components/ui/CircularServices";
import { HScrollCarousel } from "@/components/HScrollCarousel";

const services = [
  {
    icon: Building2,
    title: "Modular Workstation Manufacturing",
    copy: "From a 4-seat starter to a 200-seat floor — every bench sized, finished and cabled to your exact specification.",
  },
  {
    icon: Layers,
    title: "Sheet Metal Fabrication",
    copy: "CRCA sheet cut, bent, welded and powder coated in-house. Total quality control. Zero outsourcing.",
  },
  {
    icon: Settings2,
    title: "Custom Design & Development",
    copy: "Send us your floor plan. We return a layout-optimised workstation design within 24 hours.",
  },
  {
    icon: Wrench,
    title: "Welding & Assembly",
    copy: "Every joint MIG-welded on a squareness jig. Structural integrity inspected at every shift.",
  },
  {
    icon: Paintbrush,
    title: "Powder Coating & Finishing",
    copy: "7-step pretreatment. 60-micron electrostatic coat. Baked at 200°C. Built for long-term commercial use.",
  },
];

const stats = [
  { value: 4, suffix: "+", label: "Years of Excellence" },
  { value: 200, suffix: "+", label: "Seats Per Project" },
  { value: 8, suffix: "+", label: "Marquee Clients" },
  { value: 100, suffix: "%", label: "Custom Built" },
];

const projects = [
  { name: "Magnus Hotel", city: "Pune", slug: "pune" },
  { name: "Kotak Bank", city: "Lower Parel", slug: "lower-parel" },
  { name: "L&T Finance", city: "Pune", slug: "pune" },
  { name: "Business Bay", city: "Malad", slug: "malad" },
  { name: "Disa at Hiranandani Estate", city: "Thane", slug: "thane" },
  { name: "Friends Business Bay", city: "Borivali", slug: "borivali" },
  { name: "Veedol Ltd.", city: "Vikhroli", slug: "vikhroli" },
  { name: "Arenesha AI Lab Spaces", city: "Hyderabad", slug: "hyderabad" },
];

const focuses = [
  { icon: CheckCircle2, label: "Quality Manufacturing" },
  { icon: CheckCircle2, label: "Timely Delivery" },
  { icon: CheckCircle2, label: "Cost-Effective Solutions" },
  { icon: CheckCircle2, label: "Strong Client Relationships" },
];

const HOME_SEO = {
    title: "Modular Office Workstation & Office Furniture Manufacturer | Trinetra Engineering",
    description:
      "Office furniture manufacturer of modular office workstations, workstation tables, L shaped desks, desk partitions, cabin tables & round meeting tables. Custom-built in CRCA powder coated steel, factory-direct from Vasai East.",
    keywords: ["office workstation", "modular workstation", "workstation table for office", "office workstations cubicles", "linear workstation", "desk partitions", "office l shaped desk", "office cabin table", "round meeting table", "office furniture manufacturer", "office furniture suppliers"],
    path: "/",
};

export default function Home({ location }) {
  useSeo(location ? locationSeo(location, SITE_URL) : HOME_SEO);
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SmoothScroll />
      <Nav />
      <Hero location={location} />
      <WaveDivider />
      <TrustBar />
      {location && <LocationProjects location={location} />}
      <ProblemSection />
      <About />
      <Services />
      <HowWeWork />
      <Products />
      <CaseStudies />
      <ComparisonMatrix />
      <AssetVault />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

/* ───────── NAV ───────── */
const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(255,255,255,0)", "rgba(255,255,255,0.95)"],
  );
  const border = useTransform(
    scrollY,
    [0, 80],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.08)"],
  );
  /* scroll-aware TRINETRA color: white at top → ink after scroll */
  const titleColor = useTransform(
    scrollY,
    [0, 80],
    ["#ffffff", "var(--ink)"],
  );

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <motion.header
        style={{
          backgroundColor: bg,
          borderColor: border,
          backdropFilter: "blur(14px)",
        }}
        className="fixed top-0 inset-x-0 z-50 border-b"
      >
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <motion.div style={{ "--title-color": titleColor }}>
            <Logo titleColor="var(--title-color)" />
          </motion.div>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink/75">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-accent-blue transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/919975671961?text=Hi%20Trinetra%20Engineering%2C%20I%20would%20like%20to%20inquire%20about%20your%20workstation%20solutions."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
              aria-label="WhatsApp Us"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-4 py-2 text-sm font-semibold hover:bg-accent-blue transition-colors"
            >
              Request Quote <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <motion.button
            style={{ color: titleColor }}
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg hover:bg-black/5 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </motion.button>
        </div>
      </motion.header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMobile}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            {/* panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-72 bg-ink text-white flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <Logo />
                <button
                  onClick={closeMobile}
                  className="h-10 w-10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 flex flex-col gap-1 p-6">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={closeMobile}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                    className="text-lg font-semibold py-3 px-4 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>
              <div className="p-6 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={closeMobile}
                  className="flex items-center justify-center gap-2 rounded-full bg-accent-blue text-white px-6 py-3.5 text-sm font-semibold w-full hover:brightness-110 transition"
                >
                  Request Quote <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+919975671961"
                  className="flex items-center justify-center gap-2 mt-3 rounded-full border border-white/20 text-white px-6 py-3 text-sm font-medium w-full hover:bg-white/10 transition-colors"
                >
                  <Phone className="h-4 w-4" /> Call Us
                </a>
                <a
                  href="https://wa.me/919975671961?text=Hi%20Trinetra%20Engineering%2C%20I%20would%20like%20to%20inquire%20about%20your%20workstation%20solutions."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 mt-3 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 px-6 py-3 text-sm font-medium w-full hover:bg-green-500/20 transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────── HERO ───────── */
function Hero({ location }) {
  const label = location ? locationLabel(location) : "";
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yRaw = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 220]);
  const y = useSpring(yRaw, { stiffness: 100, damping: 30 });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink text-white"
    >
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src="/hero.jpg"
          alt="Trinetra Engineering modular workstation installation"
          className="h-full w-full object-cover opacity-60"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />
        <div className="absolute inset-0 blueprint-bg opacity-35" />
      </motion.div>


      <motion.div
        style={{ opacity }}
        className="relative mx-auto max-w-7xl px-6 pb-16 md:pb-24 pt-24 md:pt-32 w-full"
      >
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-semibold tracking-widest uppercase text-white/80 border border-white/15 mb-6">
                {location ? (
                  <>
                    <MapPin className="h-3 w-3 text-accent-blue" />
                    {location.area}, {location.region} · Made in Vasai East
                  </>
                ) : (
                  <>
                    <Factory className="h-3 w-3 text-accent-blue" />
                    Made in India · Vasai East Factory
                  </>
                )}
              </div>
            </Reveal>

            {/* AIDA - Attention: Bold, specific headline */}
            {location ? (
              <h1 className="text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] font-bold text-balance">
                <SplitText text="Modular Office Workstations in" />
                <br />
                <span className="text-accent-blue">
                  <SplitText text={`${label}.`} />
                </span>
              </h1>
            ) : (
              <h1 className="text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.93] font-bold text-balance">
                <SplitText text="Your Office Floor," />
                <br />
                <span className="text-accent-blue">
                  <SplitText text="Engineered Direct." />
                </span>
              </h1>
            )}

            {/* AIDA - Interest: Who they are + what they do */}
            <Reveal
              delay={0.35}
              className="mt-8 max-w-2xl text-lg text-white/70 leading-relaxed"
            >
              {location ? location.intro : <>
              Trinetra Engineering is an{" "}
              <strong className="text-white">office furniture manufacturer</strong>{" "}
              of <strong className="text-white">modular office workstations</strong>,
              cabin tables, meeting tables and{" "}
              <strong className="text-white">sheet metal solutions</strong> for
              India's most demanding offices — customised to your layout,
              powder-coated to your finish, and delivered directly from our
              Vasai factory.
              </>}
            </Reveal>

            {/* AIDA - Desire: Social proof inline */}
            <Reveal delay={0.45} className="mt-4 text-sm text-white/50">
              {location ? (
                <>
                  Completed in {location.area}:{" "}
                  <span className="text-white/80">
                    {location.projects.map((p) => p.client).join(" · ")}
                  </span>
                </>
              ) : (
                <>
                  Trusted by{" "}
                  <span className="text-white/80">
                    Kotak Bank · L&T Finance · Magnus Hotel
                  </span>{" "}
                  and 5 more marquee clients.
                </>
              )}
            </Reveal>

            {/* AIDA - Action: CTAs */}
            <Reveal delay={0.55} className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-accent-blue text-white px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5 transition-all shadow-lg shadow-accent-blue/30"
              >
                Browse Products <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Request a Quote
              </a>
            </Reveal>
          </div>

          {/* Stats grid */}
          <div className="lg:col-span-4 hidden lg:block">
            <Reveal delay={0.3}>
              <div className="grid grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10 backdrop-blur">
                {stats.map(({ value, suffix, label }) => (
                  <div key={label} className="bg-ink/60 p-6">
                    <div className="text-3xl font-bold text-white tabular-nums">
                      <NumberTicker value={value} suffix={suffix} />
                    </div>
                    <div className="text-xs uppercase tracking-widest text-white/55 mt-1">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] text-white/40 uppercase animate-bounce">
        Scroll to discover
      </div>
    </section>
  );
}

/* ───────── WAVE DIVIDER ───────── */
function WaveDivider() {
  return (
    <div className="relative -mb-px">
      <DynamicWaves
        height={120}
        color="#1a1a1a"
        opacity={0.3}
        amplitude={30}
        speed={0.04}
        waveCount={2}
      />
    </div>
  );
}

/* ───────── TRUST BAR (Marquee) ───────── */
function TrustBar() {
  const items = [
    "Modular Workstations",
    "◆",
    "Sheet Metal Fabrication",
    "◆",
    "Custom Design",
    "◆",
    "CRCA Powder Coated",
    "◆",
    "Welding & Assembly",
    "◆",
    "Powder Coating",
    "◆",
    "Wire Management",
    "◆",
    "Made in India",
    "◆",
    "Vasai East Factory",
    "◆",
    "4+ Years Excellence",
    "◆",
  ];
  const row = [...items, ...items, ...items];
  return (
    <section className="border-y border-border bg-ink text-white overflow-hidden py-5">
      <div className="flex marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="text-xl font-semibold tracking-tight px-5 text-white/75"
          >
            {t === "◆" ? <span className="text-accent-blue">◆</span> : t}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ───────── PROBLEM SECTION (PAS - Problem + Agitate) ───────── */
function ProblemSection() {
  const pain = [
    "Catalogue dealers can't customise for your floor plan — you fit your office around their sizes.",
    "Retail showrooms quote 6–9 weeks with no production transparency or accountability.",
    "Multiple vendors for fabrication, coating and installation means zero single point of responsibility.",
  ];

  return (
    <section className="relative py-14 md:py-24 px-6 bg-muted overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
            The Problem
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-[1.0] text-balance">
            Planning an office fit-out?{" "}
            <span className="text-accent-blue">
              Here's what slows most projects down.
            </span>
          </h2>
          <p className="mt-6 text-base text-steel leading-relaxed">
            Most procurement teams face the same three obstacles when sourcing
            office workstations, workstation tables and desk partitions for a
            fit-out. Trinetra Engineering is built to eliminate all three.
          </p>
        </Reveal>

        <div className="space-y-4">
          {pain.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex gap-4 rounded-2xl border border-border bg-white p-5">
                <div className="h-8 w-8 rounded-full bg-red-50 border border-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-red-500">
                    {i + 1}
                  </span>
                </div>
                <p className="text-sm text-steel leading-relaxed">{p}</p>
              </div>
            </Reveal>
          ))}

          {/* Solution bridge */}
          <Reveal delay={0.35}>
            <div className="flex gap-4 rounded-2xl border-2 border-accent-blue bg-accent-blue/5 p-5 mt-6">
              <ShieldCheck className="h-6 w-6 text-accent-blue shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-ink">
                  The Trinetra Solution
                </div>
                <p className="text-sm text-steel mt-1 leading-relaxed">
                  One factory. One team. Your layout, your finish, your timeline
                  — manufactured and delivered direct from Vasai East.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────── ABOUT ───────── */
function About() {
  return (
    <section id="about" className="relative py-16 md:py-32 px-6">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
              About Us
            </div>
            <h2 className="mt-4 text-5xl md:text-6xl font-bold text-balance leading-[0.95]">
              A trusted name in{" "}
              <span style={{ color: "#2a76e2" }}>sheet metal</span> for 4+
              years.
            </h2>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#2a76e2]/30 bg-[#2a76e2]/10 px-4 py-2 text-sm font-semibold text-[#2a76e2]">
              <span className="text-steel font-normal">Owner & Founder:</span>
              <span className="font-bold text-ink">Paana Jath</span>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-7 space-y-6">
          <Reveal delay={0.1}>
            <p className="text-lg text-steel leading-relaxed">
              Trinetra Engineering is a trusted name in the{" "}
              <strong style={{ color: "#2a76e2" }}>sheet metal</strong>{" "}
              industry. Backed by strong technical expertise and hands-on
              experience, we deliver{" "}
              <strong className="text-ink">
                customised solutions tailored to industrial needs.
              </strong>
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-steel leading-relaxed">
              With over{" "}
              <strong className="text-ink">4+ years of excellence</strong>, we
              specialise in manufacturing high-quality Modular Workstations,{" "}
              <strong style={{ color: "#2a76e2" }}>Sheet Metal Components</strong> and Custom Fabrication solutions —
              committed to durability, precision and customer satisfaction.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {focuses.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3.5"
                >
                  <Icon className="h-4 w-4 text-accent-blue shrink-0" />
                  <span className="text-sm font-semibold text-ink">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────── SERVICES ───────── */
function Services() {
  return (
    <section
      id="services"
      className="relative py-16 md:py-32 px-6 bg-ink text-white overflow-hidden"
    >
      <div className="absolute inset-0 blueprint-bg opacity-25" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10 md:mb-16">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
              Services
            </div>
            <h2 className="mt-4 text-5xl md:text-6xl font-bold text-balance max-w-2xl leading-[0.95]">
              Everything under{" "}
              <span className="text-accent-blue">one roof.</span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.2}
            className="max-w-md text-white/60 text-base md:text-lg"
          >
            From raw CRCA sheet to installed workstations — by one team.
          </Reveal>
        </div>

        <Reveal className="overflow-visible w-full mt-10">
          <CircularServices services={services} />
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── HOW WE WORK ───────── */
const steps = [
  {
    n: "01",
    title: "Share Your Requirement",
    body: "Send us your seat count, room dimensions, preferred finish or an existing floor plan. Our team responds within one working day.",
    cta: null,
  },
  {
    n: "02",
    title: "Receive a Custom Layout",
    body: "We design a workstation layout optimised for your space — sized to your exact dimensions and cable management needs.",
    cta: null,
  },
  {
    n: "03",
    title: "In-House Fabrication",
    body: "Every piece is cut, bent, welded, powder coated and quality-checked at our Vasai East factory.",
    cta: null,
  },
  {
    n: "04",
    title: "Delivery & Installation",
    body: "Finished workstations are packed, transported to your site and assembled by our team — ready for your team to move in.",
    cta: null,
  },
];

function HowWeWork() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-12%", "12%"],
  );

  return (
    <section className="relative overflow-hidden">
      {/* Parallax fab image */}
      <div
        ref={ref}
        className="relative h-[420px] md:h-[500px] overflow-hidden"
      >
        <motion.div
          style={{ y }}
          className="absolute inset-0 -top-[12%] -bottom-[12%]"
        >
          <img
            src="/fab.jpg"
            alt="Sheet metal fabrication at Trinetra Engineering"
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/50 to-ink" />
        </motion.div>
        <div className="relative h-full flex items-center mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
              How We Work
            </div>
            <h2 className="mt-4 text-4xl md:text-6xl font-bold text-white leading-[0.95]">
              From requirement
              <br />
              <span className="text-accent-blue">to installed workspace.</span>
            </h2>
            <p className="mt-5 text-lg text-white/65 max-w-lg">
              A straightforward four-step process — from the moment you contact
              us to the day your team moves in.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-ink text-white px-6 pt-10 md:pt-0 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <HScrollCarousel
            desktopClassName="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10 -mt-1"
            itemClassName="h-full"
          >
            {steps.map((s, i) => (
              <Reveal 
                key={s.n} 
                delay={i * 0.08} 
                className="group bg-white/5 md:bg-ink hover:bg-accent-blue/10 transition-colors p-6 md:p-8 rounded-2xl md:rounded-none border border-white/10 md:border-none relative overflow-hidden flex flex-col justify-start w-full h-full"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-blue/0 group-hover:bg-accent-blue/15 blur-2xl transition-colors hidden md:block" />
                <div className="text-4xl md:text-5xl font-bold text-white/10 md:text-white/8 leading-none mb-4 md:mb-6 group-hover:text-white/12 transition-colors">
                  {s.n}
                </div>
                <h3 className="text-base md:text-lg font-bold text-white leading-tight">
                  {s.title}
                </h3>
                <p className="mt-2 md:mt-3 text-xs md:text-sm text-white/50 md:text-white/55 leading-relaxed">
                  {s.body}
                </p>
              </Reveal>
            ))}
          </HScrollCarousel>

          <div className="mt-8 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent-blue text-white px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5 transition-all shadow-lg shadow-accent-blue/30"
            >
              Start with your requirement <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── PRODUCTS ───────── */
function Products() {
  return (
    <section id="products" className="relative py-16 md:py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 md:mb-16">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
              Products
            </div>
            <h2 className="mt-4 text-5xl md:text-6xl font-bold text-balance max-w-3xl leading-[0.95]">
              A modular system for{" "}
              <span className="text-accent-blue">every workplace.</span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.15}
            className="max-w-md text-steel text-base md:text-lg hidden md:block"
          >
            From linear and L shaped office workstations to cabin tables and
            round meeting tables — all manufactured in CRCA powder coated steel.
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
          {products.slice(0, 4).map((p, i) => (
            <Reveal key={p.code} delay={(i % 2) * 0.08}>
              <Link
                to={`/products/${p.slug}`}
                className="group relative rounded-2xl overflow-hidden bg-white border border-border hover:border-accent-blue transition-all hover:shadow-xl hover:shadow-accent-blue/5 h-full block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 text-[10px] tracking-[0.3em] font-bold uppercase bg-ink text-white px-2 py-1 rounded">
                    {p.code}
                  </div>
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm text-steel line-clamp-2 leading-relaxed">
                    {p.tagline}
                  </p>
                  <ul className="mt-3 md:mt-4 space-y-1.5 md:space-y-2">
                    {p.specs.slice(0, 3).map((s) => (
                      <li
                        key={s.label}
                        className="flex gap-2 text-sm text-steel"
                      >
                        <ChevronRight className="h-4 w-4 text-accent-blue shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-ink font-semibold">
                            {s.label}:
                          </strong>{" "}
                          {s.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 md:mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-accent-blue group-hover:gap-2 transition-all">
                    View details <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-accent-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Link>
            </Reveal>
          ))}
        </div>

        {/* View all */}
        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-8 py-4 text-sm font-semibold hover:bg-accent-blue transition-colors shadow-lg"
          >
            View All {products.length} Products{" "}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── PROJECTS ───────── */
function Projects() {
  return (
    <section
      id="projects"
      className="py-16 md:py-32 px-6 bg-ink text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
            Completed Projects
          </div>
          <h2 className="mt-4 text-5xl md:text-6xl font-bold leading-[0.95] max-w-3xl">
            Trusted across <span className="text-accent-blue">India.</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-white/60 max-w-xl hidden md:block">
            From hospitality to banking to tech — Trinetra workstations are in
            production across India's most demanding workplaces.
          </p>
        </Reveal>
        <div className="mt-16 border-t border-white/10">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}>
              <Link
                to={`/office-workstations/${p.slug}`}
                aria-label={`${p.name}, ${p.city} — office workstations in ${p.city}`}
                className="group flex items-center justify-between gap-6 py-7 border-b border-white/10 hover:px-4 transition-all"
              >
                <div className="flex items-center gap-8">
                  <div className="text-sm font-mono text-white/35 tabular-nums w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div className="text-lg md:text-4xl font-bold tracking-tight group-hover:text-accent-blue transition-colors">
                      {p.name}
                    </div>
                    <div className="text-sm text-white/45 mt-0.5">{p.city}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-7 w-7 text-white/30 group-hover:text-accent-blue group-hover:rotate-45 transition-all shrink-0" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── CONTACT ───────── */
function Contact() {
  return (
    <section
      id="contact"
      className="relative py-16 md:py-32 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.4em] text-accent-blue font-semibold">
              Contact
            </div>
            {/* AIDA - Action: Benefit-led headline */}
            <h2 className="mt-4 text-4xl md:text-6xl font-bold leading-[0.95] text-balance">
              Let's build your{" "}
              <span className="text-accent-blue">next workspace.</span>
            </h2>
            <p className="mt-6 text-lg text-steel max-w-md leading-relaxed">
              Share your seat count, floor plan or a reference image. Our team
              responds within one working day with a quote, finish options and a
              production timeline.
            </p>
          </Reveal>
          <div className="mt-8 space-y-4">
            <Reveal delay={0.1}>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 hover:border-accent-blue transition-colors group">
                <div className="h-11 w-11 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Call
                  </div>
                  <a href="tel:+919975671961" className="block text-base font-bold text-ink hover:text-accent-blue">
                    +91 99756 71961
                  </a>
                  <a href="tel:+918976096509" className="block text-sm text-steel hover:text-accent-blue">
                    +91 89760 96509
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <a
                href="https://wa.me/919975671961?text=Hi%20Trinetra%20Engineering%2C%20I%20would%20like%20to%20inquire%20about%20your%20workstation%20solutions."
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 hover:border-[#25D366] transition-colors group"
              >
                <div className="h-11 w-11 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    WhatsApp
                  </div>
                  <div className="text-base font-bold text-ink">
                    +91 79 7225 1822
                  </div>
                  <div className="text-sm text-steel">Direct chat</div>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href="mailto:trinetraengg.svp@gmail.com"
                className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 hover:border-accent-blue transition-colors group"
              >
                <div className="h-11 w-11 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Email
                  </div>
                  <div className="text-base font-bold text-ink">
                    trinetraengg.svp@gmail.com
                  </div>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5">
                <div className="h-11 w-11 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Visit
                  </div>
                  <div className="text-sm text-steel mt-1 leading-relaxed">
                    Gala No. 3 & 4, K.T. Compound,
                    <br />
                    Opp. JJ Retails & Fixtures, Wakan Pada,
                    <br />
                    Vasai East – 401209
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────── FOOTER ───────── */
function Footer() {
  return (
    <footer className="bg-ink text-white/65">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-12">
        <div>
          <Logo mono className="text-white" />
          <p className="mt-6 text-sm max-w-xs leading-relaxed">
            Modular workstations & sheet metal solutions — engineered with
            modularity, delivered with pride.
          </p>
          <p className="mt-4 text-xs text-white/35">
            www.trinetraengineering.in
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/35">
            Quick Links
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {["about", "services", "products", "projects", "contact"].map(
              (l) => (
                <li key={l}>
                  <a
                    href={`#${l}`}
                    className="hover:text-accent-blue capitalize transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/35">
            Areas We Serve
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link to={`/office-workstations/${l.slug}`} className="hover:text-accent-blue transition-colors">
                  Office workstations in {l.area}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/35">
            Contact
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="tel:+919975671961" className="hover:text-white">+91 99756 71961</a></li>
            <li><a href="tel:+918976096509" className="hover:text-white">+91 89760 96509</a></li>
            <li>trinetraengg.svp@gmail.com</li>
            <li className="leading-relaxed">
              Gala 3 & 4, K.T. Compound,
              <br />
              Wakan Pada, Vasai East – 401209
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/35">
          <span>
            © {new Date().getFullYear()} Trinetra Engineering. All rights
            reserved.
          </span>
          <LegalLinks />
        </div>
      </div>
    </footer>
  );
}
