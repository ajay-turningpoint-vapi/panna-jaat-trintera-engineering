import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LegalLinks } from "@/components/LegalLinks";


export function LegalLayout({ title, updated, children }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-4xl px-6 h-16 flex items-center justify-between">
          <Link to="/"><Logo titleColor="var(--ink)" /></Link>
          <Link to="/" className="text-sm font-medium text-steel hover:text-accent-blue inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-ink">{title}</h1>
        <p className="mt-2 text-sm text-steel">Last updated: {updated}</p>
        <div className="legal-prose mt-8 space-y-6 text-[15px] leading-relaxed text-steel">{children}</div>
      </main>
      <footer className="bg-ink text-white/60 py-8 px-6 text-sm">
        <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Trinetra Engineering</span>
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}

export function H2({ children }) {
  return <h2 className="pt-4 text-xl font-bold text-ink">{children}</h2>;
}
