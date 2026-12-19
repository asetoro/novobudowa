import type { HomeDict, SiteDict } from "./types";

export const site: SiteDict = {
  lang: "en",
  dir: "ltr",
  name: "ISTA",
  logo: "/media/ista/logo-en.png",
  menu: "Menu",
  close: "close",
  consult: "consult project",
  themeLabel: "Toggle theme",
  nav: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Clients", href: "/credentials" },
    { label: "Contact", href: "/contact" },
    { label: "Projects", href: "/projects" },
    { label: "cookie policy", href: "/privacy" },
  ],
  serviceNav: [
    { label: "Architecture", href: "/services/architecture" },
    { label: "Structural design", href: "/services/index" },
    { label: "Mechanical systems", href: "/services/index" },
    { label: "Electrical systems", href: "/services/index" },
    { label: "Deep excavation", href: "/services/index" },
    { label: "Seismic retrofit", href: "/services/renovation" },
    { label: "Project management", href: "/services/index" },
    { label: "BIM & value engineering", href: "/services/index" },
    { label: "Quantity surveying", href: "/services/index" },
  ],
  contact: {
    phone1: "+98 21 2288 9432",
    phone2: "+98 21 2288 9433",
    email: "info@istamehrazan.ir",
    company: "ISTA Mehrazan Mandegar",
    address: "Ziba St., No. 46, Unit 4",
    postal: "Tehran 1948653111",
    nationalId: "National ID: 14004709710",
  },
  footer: {
    tagline: "Integrated engineering\nfor enduring\nbuildings",
    sitemap: "SITEMAP",
    contact: "CONTACT",
    company: "COMPANY",
    services: "SERVICES",
    ctaTitle: "Ready to start your project?",
    ctaText: "Talk to us — we'll find the right engineering solution.",
    email: "info@istamehrazan.ir",
    button: "consult project",
    findUs: "FIND US:",
    credit: "IstaGroup",
  },
};

const services = [
  {
    id: "architecture",
    number: "01",
    name: "Architecture",
    short:
      "Architecture, structure, MEP, retrofitting, supervision and BIM — one integrated team from concept to handover.",
    description:
      "Feasibility, concept and phase-one design, facades, interiors and landscape — with permits and 3D visuals.",
    icon: "/media/icon-frameless.svg",
  },
  {
    id: "structural-design",
    number: "02",
    name: "Structural design",
    short: "Code-based structural systems optimised for cost, weight and buildability.",
    description: "Concrete, steel and composite systems, seismic analysis and connection design.",
    icon: "/media/icon-sliding.svg",
  },
  {
    id: "mechanical-systems",
    number: "03",
    name: "Mechanical systems",
    short: "HVAC, plumbing and fire systems engineered for comfort and safety.",
    description: "Load calculations, equipment selection and coordinated MEP drawings.",
    icon: "/media/icon-thin.svg",
  },
  {
    id: "electrical-systems",
    number: "04",
    name: "Electrical systems",
    short: "Power, lighting and low-voltage systems designed for reliability.",
    description: "Single-line diagrams, lighting design, ELV and smart building infrastructure.",
    icon: "/media/icon-blinds.svg",
  },
  {
    id: "deep-excavation",
    number: "05",
    name: "Deep excavation",
    short: "Safe, monitored excavation and stabilisation for dense urban sites.",
    description: "Shoring, anchoring, dewatering and instrumentation plans.",
    icon: "/media/icon-roof.svg",
  },
  {
    id: "seismic-retrofit",
    number: "06",
    name: "Seismic retrofit",
    short: "Assessment and strengthening of existing buildings.",
    description: "Condition survey, nonlinear analysis and retrofit detailing.",
    icon: "/media/icon-sashes.svg",
  },
  {
    id: "project-management",
    number: "07",
    name: "Project management",
    short: "MC, supervision and project control under one accountable team.",
    description: "Scheduling, cost control, quality assurance and payment certification.",
    icon: "/media/icon-picture.svg",
  },
  {
    id: "bim-value-engineering",
    number: "08",
    name: "BIM & value engineering",
    short: "One coordinated model and disciplined cost optimisation.",
    description: "Clash detection, 4D sequencing and alternative design studies.",
    icon: "/media/icon-winter.svg",
  },
  {
    id: "quantity-surveying",
    number: "09",
    name: "Quantity surveying",
    short: "Accurate measurement and transparent BOQ.",
    description: "Take-off, rate analysis and tender documentation.",
    icon: "/media/icon-all.svg",
  },
];

export const home: HomeDict = {
  hero: {
    label: "TEHRAN · ENGINEERING CONSULTANTS SINCE 1393 / 2014",
    links: [
      { label: "OUR SERVICES", href: "/services" },
      { label: "VIEW PROJECTS", href: "/projects" },
    ],
    scroll: "SCROLL",
    cta: { label: "Explore projects", href: "/projects" },
    titleTop: { gradient: "Distinctive", rest: "spaces" },
    titleSecond: "with precision and architectural art",
    band: { index: "01", caption: "ARCHITECTURE · STRUCTURE · MANAGEMENT" },
  },
  about: {
    tag: "ABOUT US",
    title: "Integrated engineering for enduring buildings",
    lead:
      "We are a consulting engineering firm delivering architecture, structure, MEP, retrofitting and construction management — from feasibility to handover.",
    values: [
      {
        number: "01",
        title: "DESIGN",
        text:
          "We design architecture, structure and MEP together in BIM — no clashes, no surprises on site.",
      },
      {
        number: "02",
        title: "ENGINEERING",
        text:
          "Seismic retrofitting, deep excavation and value engineering grounded in national and international codes.",
      },
      {
        number: "03",
        title: "MANAGEMENT",
        text:
          "MC, supervision and project control that keep time, cost and quality under one accountable team.",
      },
    ],
    cta: "MORE ABOUT US",
    image: "/media/ista/about.webp",
    marquee: "ista",
  },
  solutions: {
    tag: "OUR SERVICES",
    title: "Services",
    lead: "engineering services for every stage",
    cta: "EXPLORE ALL SERVICES",
    list: services,
  },
  clientZone: {
    tag: "FOR CLIENTS",
    titleLines: ["CLIENT", "ZONE"],
    question: "want to discuss your project?",
    text:
      "We act as your technical and management arm — feasibility, permits, contractor selection, supervision and cost control, with transparent reporting.",
    cta: "SEE CREDENTIALS",
  },
  process: {
    tag: "HOW WE WORK",
    title: "Process",
    text: "See, step by step, how a project with ISTA Mehrazan Mandegar is delivered.",
    visual: "/media/ista/process.webp",
    stages: [
      {
        number: "01",
        title: "Feasibility & brief",
        text: "Site review, geotechnical study, planning rules and spatial programme.",
      },
      {
        number: "02",
        title: "Concept & phase one",
        text: "Architectural alternatives, facades and building permit.",
      },
      {
        number: "03",
        title: "Detailed engineering",
        text: "Execution drawings, structural calculations and MEP coordinated in BIM.",
      },
      {
        number: "04",
        title: "Tender & estimate",
        text: "BOQ, cost estimate and selection of qualified contractors.",
      },
      {
        number: "05",
        title: "Supervision & control",
        text: "Resident supervision, quality checks and payment certification.",
      },
      {
        number: "06",
        title: "Handover & support",
        text: "Provisional and final handover, plus support through operation.",
      },
    ],
  },
  projects: {
    tag: "PROJECTS",
    title: "Landmark projects we have delivered",
    all: "ALL PROJECTS",
    more: "SCROLL TO SEE MORE",
    list: [
      {
        number: "01",
        title: "Niavaran Commercial Complex",
        meta: "Tehran, Niavaran · 18,000 m²",
        tags: "Structural design · Post-tensioned slabs Deep excavation",
        image: "/media/ista/projects/g09.webp",
        slug: "niavaran",
      },
      {
        number: "02",
        title: "Chitgar Residential Tower",
        meta: "Tehran, District 22 · 32,000 m²",
        tags: "Concrete structure · Shear walls U-Boot slabs",
        image: "/media/ista/projects/p14.webp",
        slug: "chitgar",
      },
      {
        number: "03",
        title: "Tose'e va Omran Headquarters",
        meta: "Tehran, District 3 · 12,500 m²",
        tags: "Steel structure · Steel deck MC & supervision",
        image: "/media/ista/projects/p02.webp",
        slug: "tosee",
      },
    ],
  },
  management: {
    tag: "MANAGEMENT",
    quote:
      "Our distinction is a systemic view: architecture, structure, MEP and project control work on one BIM model from day one, so clashes are resolved before they reach the site. We believe safety is non-negotiable. Every design follows national building regulations, 2800, ACI, AISC, ASCE and NFPA — and every report we deliver is honest, precise and independent.",
    people: [{ name: "Alireza Rezaei" }, { name: "Mohammad Hossein Karimi" }],
    image: "/media/ista/site-about-1.jpg",
  },
  testimonials: {
    tag: "CLIENT TESTIMONIALS",
    title: "Clients about us",
    counter: "01 / 09",
    letter: "Read the full reference letter",
    list: [
      {
        quote:
          "Working with ISTA Mehrazan Mandegar on the design and supervision of our headquarters was a distinct experience of engineering precision and professional commitment. Their structural optimisation and BIM coordination saved significant time and cost, and we would gladly recommend them to any client planning a demanding project.",
        author: "Tose'e va Omran Co.",
        services: "Architecture \\ Structural design \\ Supervision",
        image: "/media/ista/projects/p02.webp",
        project: "Headquarters \u00b7 12,500 m\u00b2 \u00b7 14 floors",
      },
      {
        quote:
          "Our apartment was a full design-and-build package: layout, interior, materials and site supervision. The team solved the classic details we were worried about, and every change was priced before we approved it \u2014 no surprises at handover.",
        author: "Mr. Karimi",
        services: "Interior design \\ Detail drawings \\ Supervision",
        image: "/media/ista/projects/g03.webp",
        project: "Karimi residence \u00b7 Pasdaran \u00b7 350 m\u00b2",
      },
      {
        quote:
          "A modern single-storey villa on a 670 m\u00b2 plot with a tight budget and a tight schedule. ISTA delivered the structure and facade without compromising the design, and coordinated the pool and landscape with the same team.",
        author: "Mr. Dasi",
        services: "Villa design \\ Facade \\ Construction",
        image: "/media/ista/site-dasi.webp",
        project: "Dasi villa \u00b7 Kordan \u00b7 120 m\u00b2 built area",
      },
      {
        quote:
          "We asked for a calm, warm house with a strong facade. The result is exactly that, and the engineering behind it is honest: clear drawings, realistic costs and a supervision report after every site visit.",
        author: "Mr. Mahmoudi",
        services: "Architecture \\ Structure \\ Supervision",
        image: "/media/ista/site-mahmoudi.jpg",
        project: "Mahmoudi villa",
      },
      {
        quote:
          "Retrofitting four active branches without closing a single counter was the real test. The condition survey, NDT and phased works were planned around banking hours, and each branch was handed back on schedule.",
        author: "Branches management",
        services: "Seismic retrofit \\ NDT \\ Interior redesign",
        image: "/media/ista/projects/g09.webp",
        project: "Bank branches \u00b7 4,200 m\u00b2 total",
      },
      {
        quote:
          "Post-tensioned slabs let us remove intermediate columns and gain 15% more parking in the same footprint. Coordination between architecture, structure and MEP happened on one model, so the site never waited for an answer.",
        author: "Negin Niavaran Development",
        services: "Post-tensioned slabs \\ Shoring 20 m \\ BIM",
        image: "/media/ista/projects/p16.webp",
        project: "Niavaran commercial complex \u00b7 18,000 m\u00b2",
      },
      {
        quote:
          "A 22-storey tower needs discipline more than ideas. From the shear-wall core to the U-Boot slabs and the parking jet fans, everything was coordinated before pouring, and the project control reports kept financing on track.",
        author: "Chitgar Horizon",
        services: "Structural design \\ MEP \\ Project control",
        image: "/media/ista/projects/p14.webp",
        project: "Chitgar tower \u00b7 32,000 m\u00b2 \u00b7 22 floors",
      },
      {
        quote:
          "They designed the clinic around our surgical programme, not around a catalogue of rooms. Clean and dirty flows, medical gases and HVAC were resolved in phase one, which saved us a second round of permits.",
        author: "Saadatabad clinic",
        services: "Healthcare architecture \\ MEP \\ Permit",
        image: "/media/ista/projects/p15.webp",
        project: "Clinic & surgical centre",
      },
      {
        quote:
          "A school has to be safe, bright and durable. The team delivered the structural and MEP design on time for the permit submission and stayed available through construction, including the value-engineering round we asked for.",
        author: "Danesh school complex",
        services: "Architecture \\ Structure \\ MEP",
        image: "/media/ista/projects/p11.webp",
        project: "Danesh school \u00b7 education",
      },
    ],
    join: "Join our clients",
    cta: "consult project",
  },
};
