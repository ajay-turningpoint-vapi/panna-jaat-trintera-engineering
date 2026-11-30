/*
 * Area landing pages (/office-workstations/:slug).
 * Only facts already stated on the site are used: the client name and area of
 * each completed project, and the two documented case studies. Add real
 * project details (scope, seats, year, photos) to `projects[].details` /
 * `projects[].photos` when available. Set `heroImage` on a location to use its
 * own background photo; otherwise the home page hero image is used.
 */
export const locations = [
  {
    slug: "pune",
    area: "Pune",
    region: "Maharashtra",
    intro:
      "Pune's IT parks, banks and hotels need workstations that are built to a floor plan and delivered on schedule. We manufacture every workstation at our own factory in Vasai East and deliver and install them in Pune with our own team.",
    projects: [
      { client: "Magnus Hotel", sector: "Hospitality" },
      {
        client: "L&T Finance",
        sector: "Financial services",
        details:
          "A bare floorplate transformed into a fully cable-managed open-plan office — linear modular workstations with matching cabin tables, fabricated and installed from our Vasai East factory.",
        before: "/case1_before.png",
        after: "/case1_after.png",
      },
    ],
  },
  {
    slug: "lower-parel",
    area: "Lower Parel",
    region: "Mumbai",
    intro:
      "Lower Parel's corporate towers and bank offices expect a premium finish and minimal disruption during fit-out. We build workstations, cabin tables and conference tables to your dimensions and finish, then deliver them from Vasai East.",
    projects: [
      {
        client: "Kotak Bank",
        sector: "Banking",
        details:
          "Bespoke conference table paired with D-leg cabin workstations across 14 executive cabins — all manufactured to the bank's finish and dimension specification.",
        before: "/case2_before.png",
        after: "/case2_after.png",
      },
    ],
  },
  {
    slug: "malad",
    area: "Malad",
    region: "Mumbai",
    intro:
      "Malad's commercial complexes are home to growing teams that need workstations which scale as headcount grows. Our modular linear and sharing workstations connect end-to-end, so you can add seats later without replacing what you have.",
    projects: [{ client: "Business Bay", sector: "Commercial office" }],
  },
  {
    slug: "thane",
    area: "Thane",
    region: "Maharashtra",
    intro:
      "Thane is close to our Vasai East factory, which keeps delivery quick and site visits easy. We plan the layout, manufacture the workstations and install them with our own crew.",
    projects: [{ client: "Disa at Hiranandani Estate", sector: "Commercial office" }],
  },
  {
    slug: "borivali",
    area: "Borivali",
    region: "Mumbai",
    intro:
      "For offices in Borivali, our Vasai East factory is a short drive away. That means faster site visits, quicker delivery and direct access to the people who build your furniture.",
    projects: [{ client: "Friends Business Bay", sector: "Commercial office" }],
  },
  {
    slug: "vikhroli",
    area: "Vikhroli",
    region: "Mumbai",
    intro:
      "Vikhroli's corporate and industrial offices need hard-wearing furniture. Our workstations and tables use CRCA powder coated steel structures with built-in cable management, made for daily commercial use.",
    projects: [{ client: "Veedol Ltd.", sector: "Corporate office" }],
  },
  {
    slug: "hyderabad",
    area: "Hyderabad",
    region: "Telangana",
    intro:
      "We also take on projects outside Maharashtra. For teams in Hyderabad, we manufacture to your layout at our Vasai East factory and ship and install the finished workstations on site.",
    projects: [{ client: "Arenesha AI Lab Spaces", sector: "Technology / lab space" }],
  },
];

export function getLocation(slug) {
  return locations.find((l) => l.slug === slug);
}

export function locationLabel(l) {
  return l.region === "Mumbai" ? `${l.area}, Mumbai` : l.area;
}

export function locationSeo(loc, siteUrl) {
  const label = locationLabel(loc);
  const clients = loc.projects.map((p) => p.client).join(" and ");
  return {
    title: `Modular Office Workstations in ${label} | Trinetra Engineering`,
    description: `Modular office workstations, cabin tables and meeting tables for offices in ${label}. Factory-direct from Vasai East, installed by our own team. Projects include ${clients}.`,
    keywords: [`office workstation ${loc.area}`, `modular workstation ${loc.area}`, `office furniture manufacturer ${loc.area}`, `office cabin table ${loc.area}`, `workstation table for office ${loc.area}`],
    path: `/office-workstations/${loc.slug}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Modular office workstation manufacturing and installation",
      name: `Modular Office Workstations in ${label}`,
      provider: { "@type": "LocalBusiness", name: "Trinetra Engineering", url: siteUrl, telephone: "+91-9975671961" },
      areaServed: { "@type": "Place", name: `${loc.area}, ${loc.region}` },
      url: `${siteUrl}/office-workstations/${loc.slug}`,
    },
  };
}
