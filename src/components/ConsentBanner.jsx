import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readConsent, saveConsent, onOpenConsentSettings } from "@/lib/consent";

export function ConsentBanner() {
  const [open, setOpen] = useState(() => !readConsent());

  useEffect(() => onOpenConsentSettings(() => setOpen(true)), []);

  if (!open) return null;

  const choose = (value) => {
    saveConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Analytics cookie consent"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-2xl rounded-2xl border border-border bg-white p-5 shadow-2xl sm:inset-x-6"
    >
      <p className="text-sm text-ink font-semibold">We use analytics cookies only with your consent</p>
      <p className="mt-1 text-xs leading-relaxed text-steel">
        With your permission, we use Google Analytics to understand how visitors use this site (pages viewed,
        device type, approximate location). We do not use advertising cookies. You can change your choice any
        time from “Cookie settings” in the footer. See our{" "}
        <Link to="/privacy-policy" className="text-accent-blue underline">Privacy Policy</Link>.
      </p>
      <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-ink hover:border-accent-blue"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-blue"
        >
          Accept analytics
        </button>
      </div>
    </div>
  );
}
