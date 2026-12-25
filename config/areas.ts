/**
 * Communities in the service area: Orange County, California.
 *
 * TODO(owner): confirm each community is one you want to take work in. To stop
 * publishing a page, set `published: false`; it disappears from the site,
 * sitemap, structured data, and llms.txt.
 *
 * Pages describe the area served. Local facts here are deliberately general and
 * verifiable (who issues permits, which utility serves the area, coastal vs.
 * inland conditions, typical housing).
 */
export type Area = {
  slug: string;
  name: string;
  published: boolean;
  /** Incorporated city, or unincorporated community under the County. */
  kind: "city" | "community";
  permitAuthority: string;
  /** County the community is in; defaults to Orange County. */
  county?: string;
  wikipedia: string;
  /** coastal: the beach cities; inland: North County; central: Central County. */
  setting: "coastal" | "inland" | "central";
  intro: string;
  considerations: { title: string; body: string }[];
  /** Service slugs most relevant here, in order. */
  services: string[];
  nearby: string[];
};

export const DEFAULT_COUNTY = "Orange County";
export const countyOf = (a: Pick<Area, "county">) => a.county ?? DEFAULT_COUNTY;

export const areas: Area[] = [
  {
    slug: "orange",
    name: "Orange",
    published: true,
    kind: "city",
    permitAuthority: "the City of Orange's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Orange,_California",
    setting: "central",
    intro:
      "Pacific Plains Electric is based in the City of Orange and provides residential and commercial electrical services here, from repairs in Old Towne's older homes to panel upgrades, EV chargers, and remodel wiring across the city.",
    considerations: [
      {
        title: "Old Towne and older homes",
        body: "Many homes in and around Old Towne Orange are decades old, and original wiring, small panels, and two-prong outlets are common. Homes in the historic district may also need review for visible exterior changes, so it helps to plan fixture and equipment locations early.",
      },
      {
        title: "Mid-century tracts adding new loads",
        body: "Houses from the 1950s and 60s were wired for far less than a modern household uses. Adding an EV charger, a heat pump, or an ADU usually starts with a load evaluation to see whether the existing service can handle it.",
      },
      {
        title: "Larger lots in the hills",
        body: "Properties toward the eastern hills often have detached garages, workshops, pools, and long outdoor lighting runs. Power to an outbuilding is planned around the distance, the load, and what the main panel can spare.",
      },
    ],
    services: ["troubleshooting", "panel-upgrades", "ev-charger-installation", "remodel-electrical", "lighting"],
    nearby: ["villa-park", "santa-ana", "tustin", "anaheim"],
  },
  {
    slug: "villa-park",
    name: "Villa Park",
    published: true,
    kind: "city",
    permitAuthority: "the City of Villa Park's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Villa_Park,_California",
    setting: "central",
    intro:
      "Pacific Plains Electric serves homeowners in Villa Park, a small residential city of larger lots and custom homes surrounded by the City of Orange.",
    considerations: [
      {
        title: "Larger homes, larger loads",
        body: "Custom homes with pools, spas, outdoor kitchens, and multiple HVAC systems put real demand on the panel. A load evaluation shows whether there is room for an EV charger or another addition before you choose equipment.",
      },
      {
        title: "Landscape and outdoor lighting",
        body: "Long driveways, gardens, and patios often rely on low-voltage landscape lighting and outdoor circuits. When lights fail in sections, the cause is often a transformer, a buried connection, or a tripped GFCI.",
      },
      {
        title: "Backup power",
        body: "Southern California Edison can turn off power in high fire-risk areas during dangerous weather. A generator connected through a transfer switch or approved interlock keeps essentials running without backfeeding the utility line.",
      },
    ],
    services: ["panel-upgrades", "lighting", "generators", "ev-charger-installation", "dedicated-circuits"],
    nearby: ["orange", "anaheim", "yorba-linda"],
  },
  {
    slug: "anaheim",
    name: "Anaheim",
    published: true,
    kind: "city",
    permitAuthority: "the City of Anaheim's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Anaheim,_California",
    setting: "inland",
    intro:
      "Pacific Plains Electric provides electrical repair, upgrades, and installations for homes and businesses in Anaheim, from older neighborhoods near downtown to Anaheim Hills.",
    considerations: [
      {
        title: "A city-owned electric utility",
        body: "Anaheim Public Utilities, not Southern California Edison, supplies electricity in Anaheim. Service upgrades and meter work are coordinated with the city utility, so we plan that step into the schedule.",
      },
      {
        title: "Older tract homes",
        body: "Many Anaheim homes date from the 1950s through the 1970s. Small panels, crowded breakers, and ungrounded outlets are common, and remodels are a good time to bring circuits up to current code.",
      },
      {
        title: "Commercial and hospitality",
        body: "Shops, restaurants, and offices need reliable lighting and dedicated equipment circuits, with work scheduled around opening hours.",
      },
    ],
    services: ["panel-upgrades", "troubleshooting", "commercial-electrical", "ev-charger-installation", "outlet-switch-installation"],
    nearby: ["orange", "fullerton", "yorba-linda", "villa-park"],
  },
  {
    slug: "santa-ana",
    name: "Santa Ana",
    published: true,
    kind: "city",
    permitAuthority: "the City of Santa Ana's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Santa_Ana,_California",
    setting: "central",
    intro:
      "Pacific Plains Electric serves homes, rentals, and businesses in Santa Ana, the county seat, including its historic neighborhoods and busy commercial corridors.",
    considerations: [
      {
        title: "Historic neighborhoods",
        body: "Older homes in neighborhoods such as Floral Park and French Park can still have original wiring, small panels, or circuits that have been added onto over the years. Repairs and upgrades are planned around the house as it is.",
      },
      {
        title: "Rentals and multi-unit buildings",
        body: "Duplexes and apartments often need repairs between tenants, outlet and lighting replacements, and separate circuits or meters checked before move-in.",
      },
      {
        title: "Storefronts and tenant spaces",
        body: "Small businesses moving into an existing space usually need lighting, outlets, and equipment circuits matched to how they will use it.",
      },
    ],
    services: ["troubleshooting", "electrical-repair", "panel-upgrades", "commercial-electrical", "outlet-switch-installation"],
    nearby: ["orange", "tustin", "irvine"],
  },
  {
    slug: "tustin",
    name: "Tustin",
    published: true,
    kind: "city",
    permitAuthority: "the City of Tustin's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Tustin,_California",
    setting: "central",
    intro:
      "Pacific Plains Electric provides residential and commercial electrical services in Tustin, from older homes in Old Town to newer neighborhoods at Tustin Legacy.",
    considerations: [
      {
        title: "Old Town and older homes",
        body: "Older houses can have outdated panels, ungrounded outlets, or wiring that has been added onto over the years. Kitchen and bath remodels are a good time to bring circuits up to current code.",
      },
      {
        title: "Newer homes adding EV charging",
        body: "Many newer Tustin homes have room in the panel for a Level 2 charger, but it should be confirmed with a load evaluation before choosing a charger size.",
      },
      {
        title: "HOA communities",
        body: "Some neighborhoods need HOA approval for visible exterior work such as fixtures or equipment on outside walls. It helps to plan locations and get approval before work starts.",
      },
    ],
    services: ["remodel-electrical", "ev-charger-installation", "panel-upgrades", "lighting", "troubleshooting"],
    nearby: ["orange", "santa-ana", "irvine"],
  },
  {
    slug: "irvine",
    name: "Irvine",
    published: true,
    kind: "city",
    permitAuthority: "the City of Irvine's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Irvine,_California",
    setting: "central",
    intro:
      "Pacific Plains Electric serves homeowners, landlords, and businesses in Irvine, a master-planned city of newer homes, townhomes, condos, and offices.",
    considerations: [
      {
        title: "EV charging in homes and condos",
        body: "Irvine has a lot of electric vehicles. In a single-family home a Level 2 charger is usually a matter of panel capacity; in a condo or townhome it can also depend on where the meter and parking are and what the HOA allows.",
      },
      {
        title: "HOA approvals",
        body: "Many communities need HOA approval for visible exterior changes. Planning fixture, charger, and equipment locations early keeps the project moving.",
      },
      {
        title: "Offices and tenant improvements",
        body: "Office and retail suites often need lighting upgrades, new circuits, and equipment connections as tenants change.",
      },
    ],
    services: ["ev-charger-installation", "lighting", "commercial-electrical", "dedicated-circuits", "remodel-electrical"],
    nearby: ["tustin", "santa-ana", "newport-beach"],
  },
  {
    slug: "fullerton",
    name: "Fullerton",
    published: true,
    kind: "city",
    permitAuthority: "the City of Fullerton's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Fullerton,_California",
    setting: "inland",
    intro:
      "Pacific Plains Electric provides electrical repair, upgrades, and installations for homes and businesses in Fullerton, from older homes near downtown to hillside neighborhoods.",
    considerations: [
      {
        title: "Older homes and original wiring",
        body: "Many Fullerton homes are decades old. Two-prong outlets, small panels, and circuits that trip when appliances run together are common reasons for a diagnostic visit.",
      },
      {
        title: "Rentals near the universities",
        body: "With a large rental market around the colleges, a lot of electrical work here is repairs between tenants and making sure smoke-alarm and kitchen circuits are working before move-in.",
      },
      {
        title: "Adding loads to an existing panel",
        body: "EV chargers, spas, and heat pumps are the most common reasons a panel runs out of room. A load evaluation shows whether you need an upgrade or just a new circuit.",
      },
    ],
    services: ["troubleshooting", "panel-upgrades", "outlet-switch-installation", "ev-charger-installation", "remodel-electrical"],
    nearby: ["anaheim", "yorba-linda"],
  },
  {
    slug: "yorba-linda",
    name: "Yorba Linda",
    published: true,
    kind: "city",
    permitAuthority: "the City of Yorba Linda's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Yorba_Linda,_California",
    setting: "inland",
    intro:
      "Pacific Plains Electric serves homeowners in Yorba Linda, including larger homes, hillside properties, and lots with pools and outbuildings.",
    considerations: [
      {
        title: "Power shutoffs and backup power",
        body: "Southern California Edison can turn off power in high fire-risk areas during dangerous weather, including some foothill neighborhoods. A generator connected through a transfer switch or approved interlock keeps essentials running safely.",
      },
      {
        title: "Pools, spas, and outbuildings",
        body: "Pool equipment, spas, detached garages, and workshops each need properly sized circuits, and some need their own subpanel. They are planned around the distance and what the main panel can spare.",
      },
      {
        title: "EV chargers on larger homes",
        body: "Larger homes often have room for a Level 2 charger, but with pools, multiple HVAC units, and other big loads it should still be confirmed with a load evaluation.",
      },
    ],
    services: ["generators", "dedicated-circuits", "panel-upgrades", "ev-charger-installation", "lighting"],
    nearby: ["anaheim", "villa-park", "fullerton"],
  },
  {
    slug: "huntington-beach",
    name: "Huntington Beach",
    published: true,
    kind: "city",
    permitAuthority: "the City of Huntington Beach's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Huntington_Beach,_California",
    setting: "coastal",
    intro:
      "Pacific Plains Electric serves homes and businesses in Huntington Beach, where many older homes near the coast are being updated for how people live today.",
    considerations: [
      {
        title: "Salt air near the beach",
        body: "Coastal air corrodes exterior fixtures, outdoor outlets, meter bases, and panel connections faster than inland. Corrosion-resistant fixtures and weatherproof covers last longer here.",
      },
      {
        title: "Smaller panels in older homes",
        body: "Older homes often have smaller electrical services and fewer circuits than a modern household needs. Frequent breaker trips and dimming lights are signs the panel or a circuit is overloaded.",
      },
      {
        title: "Two-prong outlets",
        body: "Ungrounded outlets are common in older housing. They can be updated with proper grounding or GFCI protection, depending on what the wiring allows.",
      },
    ],
    services: ["panel-upgrades", "outlet-switch-installation", "troubleshooting", "lighting", "ev-charger-installation"],
    nearby: ["newport-beach"],
  },
  {
    slug: "newport-beach",
    name: "Newport Beach",
    published: true,
    kind: "city",
    permitAuthority: "the City of Newport Beach's building department",
    wikipedia: "https://en.wikipedia.org/wiki/Newport_Beach,_California",
    setting: "coastal",
    intro:
      "Pacific Plains Electric provides electrical services for homes, rentals, and businesses in Newport Beach, from beach cottages to large remodels.",
    considerations: [
      {
        title: "Corrosion close to the water",
        body: "Exterior fixtures, outdoor outlets, and panel connections close to the water corrode faster than inland. Weather-resistant devices and in-use covers hold up better.",
      },
      {
        title: "Remodels and additions",
        body: "Kitchen and whole-home remodels often add circuits, lighting, and equipment that the original service was never sized for. Planning the electrical early keeps the project on schedule.",
      },
      {
        title: "Rentals and second homes",
        body: "Vacation rentals and second homes need dependable outlets, lighting, and safety circuits between guests, with repairs scheduled around bookings.",
      },
    ],
    services: ["remodel-electrical", "lighting", "panel-upgrades", "electrical-repair", "ev-charger-installation"],
    nearby: ["huntington-beach", "irvine"],
  },
];

export const publishedAreas = areas.filter((a) => a.published);
export const findArea = (slug: string) => publishedAreas.find((a) => a.slug === slug);
