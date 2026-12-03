// Single source of truth for the site's content.
// Facts come from content/requirements.md and content/brand-and-pricing.md.
// Rule: never invent numbers, quotes or results. Leave a field empty and the UI hides it.

export const site = {
  name: "creative works",
  legalName: "Creative Works",
  parent: "A unit of SaiDurga Enterprises",
  descriptor: "A Digital Marketing & Technology Company",
  logoTagline: "Innovation | Design | Marketing",
  tagline: ["Creative Ideas.", "Powerful Execution.", "Measurable Growth."],
  // The live domain. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a staging copy).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://thecreativeworks.in").replace(/\/$/, ""),
  phone: "+91 76196 72667",
  phoneRaw: "917619672667",
  email: "admin@thecreativeworks.in",
  address: {
    street: "1950, 1st B Main Road, 13th Cross, RPC Layout",
    locality: "Vijayanagar",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560040",
    country: "IN",
  },
  // TODO(client): add the real profile URLs. Empty ones are hidden.
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
  brochure: "/creative-works-brochure.pdf",
  availability: "Open for new projects",
};

export const whatsappLink = (text = "Hi Creative Works, I'd like to talk about a project.") =>
  `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/work/", label: "Our work" },
  { href: "/services/", label: "Services" },
  { href: "/clients/", label: "Clients" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

/* ---------------- Services ---------------- */

export type Pillar = "Creativity" | "Technology" | "Growth";

// One line per discipline, shown beside its services.
export const pillarLines: Record<Pillar, string> = {
  Creativity: "Ideas people stop scrolling for.",
  Technology: "AI voice agents, websites and apps that do the work.",
  Growth: "Campaigns measured in enquiries.",
};

export const services: { name: string; pillar: Pillar; line: string }[] = [
  { name: "AI Video Production", pillar: "Creativity", line: "AI-assisted films and reels, made fast and on brand." },
  { name: "Professional Video Production", pillar: "Creativity", line: "Shoots, edits and promotional films." },
  { name: "Graphic Designing", pillar: "Creativity", line: "Posters, creatives, logos and brand identity." },
  { name: "Content Creation", pillar: "Creativity", line: "Posts, reels and copy planned on a content calendar." },
  { name: "AI Voice Agent", pillar: "Technology", line: "An AI voice that answers calls, books appointments and handles enquiries day and night, in your customers' language." },
  { name: "Website Development", pillar: "Technology", line: "Static, dynamic and e-commerce sites with payments and automation." },
  { name: "App Development", pillar: "Technology", line: "Android and iOS apps from one codebase, with admin panels." },
  { name: "Conversion Rate Optimisation", pillar: "Technology", line: "Landing pages and website improvements, tested to turn more visitors into customers." },
  { name: "Analytics & Tracking", pillar: "Technology", line: "Google Analytics, ad pixels and dashboards that show what is working." },
  { name: "Digital Marketing Strategy", pillar: "Growth", line: "One plan across search, social, content and ads, built around your goals." },
  { name: "SEO", pillar: "Growth", line: "Search engine optimisation, local SEO and Google Business Profile, so customers find you first." },
  { name: "Google Ads", pillar: "Growth", line: "Search, display and YouTube campaigns that turn intent into enquiries." },
  { name: "Meta Ads", pillar: "Growth", line: "Facebook and Instagram ad campaigns, targeted and tested for results." },
  { name: "Social Media Marketing & Management", pillar: "Growth", line: "Monthly plans with posters, reels, page management and community growth." },
  { name: "Content Marketing", pillar: "Growth", line: "Blogs, articles and campaigns that build trust and bring steady traffic." },
  { name: "Email & WhatsApp Marketing", pillar: "Growth", line: "Automated email and WhatsApp journeys, broadcasts and follow-ups." },
  { name: "AI-Powered Marketing", pillar: "Growth", line: "AI tools for content, targeting and automation, so campaigns move faster." },
];

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
// "Seventeen", for headings that count the services.
export const servicesCount = (() => {
  const w = numberWords[services.length] ?? String(services.length);
  return w[0].toUpperCase() + w.slice(1);
})();

/* ---------------- Packages (from the brochure, prices kept off the site) ---------------- */

export type Plan = { name: string; includes: string[]; popular?: boolean };

export const packages: { id: string; title: string; intro: string; plans: Plan[] }[] = [
  {
    id: "websites",
    title: "Website development",
    intro: "Built once, cared for after. Hosting and care are arranged separately.",
    plans: [
      { name: "Static Website", includes: ["Clean, fast business website", "Who you are and how to reach you"] },
      { name: "Dynamic Website", includes: ["Edit it yourself", "Forms and blog", "More pages"], popular: true },
      { name: "Dynamic + Payments & Automation", includes: ["Online payments", "Automated orders and emails", "Follow-ups"] },
      { name: "Full-Stack Web Development & Management", includes: ["Design and development", "Hosting and updates", "Daily care"] },
      { name: "Custom Website", includes: ["Built from scratch around your workflow"] },
    ],
  },
  {
    id: "social",
    title: "Social media marketing & management",
    intro: "Monthly retainers, shaped around your brand and your calendar.",
    plans: [
      { name: "Basic", includes: ["12 posters", "3 reels", "Page management", "Content calendar"] },
      { name: "Standard", includes: ["15 posters", "8 reels", "Page management", "Brand assistance", "Content calendar"], popular: true },
      { name: "Elite", includes: ["20 posters", "10 reels", "Page management", "WhatsApp & email automation", "Brand assistance", "Content calendar"] },
      { name: "Management & Upscaling", includes: ["A growth plan for followers, reach and sales"] },
    ],
  },
  {
    id: "apps",
    title: "App development",
    intro: "Android and iOS from one codebase, launched on the stores.",
    plans: [
      { name: "Pro App", includes: ["Up to 15 screens", "Custom UI/UX", "Sign-up, login and profile", "Admin panel", "Push notifications", "Payments", "Backend, database and APIs", "Store launch", "3 months support"] },
      { name: "Elite App", includes: ["Everything in Pro", "25+ premium screens", "Multi-role logins and dashboards", "Real-time chat, maps and tracking", "Third-party and AI integrations", "Analytics, security and cloud", "App store optimisation", "6 months support"] },
    ],
  },
];

export const extras: string[] = [
  "Logo & Brand Identity",
  "E-commerce Website",
  "SEO",
  "Google Business Profile Setup",
  "Reel / Video Editing",
  "WhatsApp & Email Automation",
  "Ad Campaign Management",
  "Website Care & Hosting",
];


/* ---------------- Projects ---------------- */

export type Tone = "red" | "blue" | "green" | "yellow" | "board" | "ink" | "chalk";

export type Result = { metric: string; before?: string; after: string; timeframe: string; source: string };

// A vertical film we made (9:16). Encoded files live in public/work/<slug>/.
export type Film = { id: string; title: string; kind: string; src: string; loop: string; poster: string };

export type Project = {
  slug: string;
  name: string;
  category: "Digital Marketing" | "Travel Marketing" | "Branding" | "Web Development";
  industry: string;
  summary: string;
  services: string[];
  hero?: boolean;
  demo?: boolean; // a showcase build of our web work, not a client project: labelled "Showcase build", kept out of client counts
  live?: string; // the live website we built
  tone: Tone; // cube colour of the title card shown until real media arrives
  // Media lives in public/work/<slug>/. Fill these as files arrive.
  media: { poster?: string; video?: string; images?: string[]; portrait?: boolean };
  logo?: { src: string; width: number; height: number; bg: string }; // the client's own logo, shown on a tile of this colour
  films?: Film[];
  brief?: string; // the "before": the idea or raw material, in the client's words
  approach?: string;
  results?: Result[]; // only real figures, each with a source
  quote?: { text: string; name: string; role: string };
};

// Reels were removed until the new ones arrive. Add them back per project, e.g.
//   films: [film("sevarpane", "<file-id>", "<title>", "Seva film")],
// with <file-id>.mp4, <file-id>-loop.mp4 and <file-id>.webp in public/work/<slug>/.
export const film = (slug: string, id: string, title: string, kind: string): Film => ({
  id,
  title,
  kind,
  src: `/work/${slug}/${id}.mp4`,
  loop: `/work/${slug}/${id}-loop.mp4`,
  poster: `/work/${slug}/${id}.webp`,
});

export const projects: Project[] = [
  {
    slug: "sevarpane",
    logo: { src: "/work/sevarpane/logo.webp", width: 218, height: 240, bg: "#fbf9ec" },
    name: "Sevarpane",
    category: "Digital Marketing",
    industry: "Spiritual & seva",
    summary: "The website for booking temple sevas and poojas online, plus the seva films, posters and campaigns that bring devotees to it.",
    services: ["Seva & puja booking website", "Seva films", "Poster design", "Digital seva promotion"],
    hero: true,
    live: "https://sevarpane.in",
    tone: "red",
    approach:
      "We built sevarpane.in, where devotees book sevas and poojas at temples, shop sacred products, and check a Hindu calendar with each day's panchang and seva dates. For every seva we make a vertical film for social media: the temple, its story and the seva.",
    media: {
      poster: "/work/sevarpane/home.webp",
      images: ["/work/sevarpane/sevas.webp", "/work/sevarpane/products.webp", "/work/sevarpane/calendar.webp"],
    },
    films: [
      film("sevarpane", "kukke", "Kukke Shri Subramanya Temple", "Seva film"),
      film("sevarpane", "raghavendra-swamy", "Raghavendra Swamy", "Seva film"),
      film("sevarpane", "koragajja", "Koragajja Kshetra", "Seva film"),
      film("sevarpane", "bade-hanuman", "Shri Bade Hanuman Ji Mandir", "Seva film"),
      film("sevarpane", "yellamma", "Yellamma Kshetra", "Seva film"),
    ],
  },
  {
    slug: "sds-tourism",
    logo: { src: "/work/sds-tourism/logo.webp", width: 213, height: 240, bg: "#ffffff" },
    name: "SDS Tourism",
    category: "Travel Marketing",
    industry: "Travel & tourism",
    summary: "Travel promotional videos, tour packages and social media content.",
    services: ["Travel films", "Tour package creatives", "Social media content"],
    hero: true,
    tone: "blue",
    media: { poster: "/work/sds-tourism/travellers.webp", portrait: true },
    films: [
      film("sds-tourism", "sds-tour", "SDS Tourism tours", "Travel film"),
      film("sds-tourism", "sds-vietnam", "Vietnam tour", "Travel film"),
    ],
  },
  {
    slug: "adigas-yatra",
    logo: { src: "/work/adigas-yatra/logo.webp", width: 654, height: 161, bg: "transparent" },
    name: "Adigas Yatra",
    category: "Travel Marketing",
    industry: "Pilgrimage & travel",
    summary: "Travel films and reels for pilgrimage tours, and an AI voice agent for customer enquiries.",
    services: ["Travel films & reels", "AI voice agent"],
    tone: "blue",
    media: { poster: "/work/adigas-yatra/adigas-yatra-film.webp", portrait: true },
    films: [
      film("adigas-yatra", "adigas-yatra-film", "Adigas Yatra", "Travel film"),
      film("adigas-yatra", "kashi-gaya-ayodhya", "Kashi, Gaya & Ayodhya yatra", "Travel film"),
      film("adigas-yatra", "puri-jagannath", "Puri Jagannath yatra", "Travel film"),
    ],
  },
  {
    slug: "mind-and-body-wellness",
    logo: { src: "/work/mind-and-body-wellness/logo.webp", width: 264, height: 72, bg: "#0b0b10" },
    name: "Mind and Body Wellness Centre",
    category: "Digital Marketing",
    industry: "Health & wellness",
    summary: "Videos, social media management, posters and a website for a wellness centre.",
    services: ["Videos & reels", "Social media management", "Posters & creatives", "Website"],
    tone: "green",
    media: { poster: "/work/mind-and-body-wellness/shoulder-twist.webp", portrait: true },
    films: [
      film("mind-and-body-wellness", "shoulder-twist", "Shoulder & upper body twist", "Wellness film"),
      film("mind-and-body-wellness", "trunk-half-rotation", "Trunk half rotation", "Wellness film"),
    ],
  },
  {
    slug: "varnika-sarees",
    name: "Varnika Sarees",
    category: "Web Development",
    industry: "Fashion & ethnic wear",
    summary: "An online saree boutique: new collections, a shop you can filter by weave, a step-by-step checkout and order tracking.",
    services: ["E-commerce website", "Product catalogue & filters", "Checkout & order tracking"],
    demo: true,
    live: "https://saree-demo-sskn.onrender.com/",
    tone: "green",
    media: {
      poster: "/work/varnika-sarees/home.webp",
      images: ["/work/varnika-sarees/collections.webp", "/work/varnika-sarees/shop.webp", "/work/varnika-sarees/checkout.webp"],
    },
  },
  {
    slug: "nutri-tious",
    name: "Nutri-tious",
    category: "Web Development",
    industry: "Sports nutrition",
    summary: "A premium sports-nutrition store: shop by brand or category, save to a wishlist, and find a store nearby.",
    services: ["E-commerce website", "Brand & category catalogue", "Store locations"],
    demo: true,
    live: "https://nutri-tious.onrender.com/",
    tone: "ink",
    media: {
      poster: "/work/nutri-tious/home.webp",
      images: ["/work/nutri-tious/featured.webp", "/work/nutri-tious/brands.webp"],
    },
  },
];

// Clients shown on the site. Showcase builds (demo: true) appear in Our Work but are not clients.
const featuredClients = ["sevarpane", "sds-tourism", "adigas-yatra", "mind-and-body-wellness"];
export const clients = projects.filter((p) => featuredClients.includes(p.slug));

// Every film across projects, newest client first, for the reels strip.
export const films = projects.flatMap((p) => (p.films ?? []).map((f) => ({ ...f, project: p })));

/* ---------------- Numbers (actual figures only) ---------------- */
// Each stat must carry its source. A stat with value null is not shown.
// TODO(client): fill projects completed, videos & creatives delivered, retention rate.

const industries = new Set(clients.map((c) => c.industry));

export const stats: { value: string | null; label: string; source: string }[] = [
  { value: "100+", label: "Client brands served", source: `Brands we have worked with since we started. A selection is shown on this site: ${clients.map((c) => c.name).join(", ")}.` },
  { value: "10+", label: "Industries covered", source: `Including ${[...industries].join(", ").toLowerCase()}, and more.` },
  { value: `${services.length}+`, label: "Services under one roof", source: "Creativity, technology and growth services listed on the Services page." },
  { value: null, label: "Projects completed", source: "Project log, delivered and invoiced projects only." },
  { value: null, label: "Videos & creatives delivered", source: "Delivery folders per client, all formats." },
  { value: null, label: "Client retention rate", source: "Clients active for 2+ consecutive quarters ÷ all clients." },
];

// TODO(client): genuine testimonials only. The section is hidden while this is empty.
export const testimonials: { text: string; name: string; role: string; company: string }[] = [];
