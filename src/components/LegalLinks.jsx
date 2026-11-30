import { Link } from "react-router-dom";
import { openConsentSettings } from "@/lib/consent";

export function LegalLinks({ className = "" }) {
  return (
    <nav aria-label="Legal" className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs ${className}`}>
      <Link to="/privacy-policy" className="hover:text-white underline-offset-4 hover:underline">Privacy Policy</Link>
      <Link to="/terms" className="hover:text-white underline-offset-4 hover:underline">Terms of Use</Link>
      <button type="button" onClick={openConsentSettings} className="hover:text-white underline-offset-4 hover:underline">
        Cookie settings
      </button>
    </nav>
  );
}
