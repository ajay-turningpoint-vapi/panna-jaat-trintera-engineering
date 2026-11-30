import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Home from "@/pages/Home";
import { getLocation } from "@/lib/locations";
import { useSeo } from "@/lib/seo";

/* Area pages reuse the full home page layout, with area-specific hero, SEO and projects. */
export default function LocationPage() {
  const { slug } = useParams();
  const loc = getLocation(slug);

  if (!loc) return <NotFound slug={slug} />;
  return <Home key={loc.slug} location={loc} />;
}

function NotFound({ slug }) {
  useSeo({ title: "Location not found | Trinetra Engineering", path: `/office-workstations/${slug}` });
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
