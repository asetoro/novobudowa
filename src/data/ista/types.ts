export type Locale = "en" | "fa";

export type LinkItem = { label: string; href: string };

export type Service = {
  id: string;
  number: string;
  name: string;
  short: string;
  description: string;
  icon: string;
};

export type ProjectCard = {
  number: string;
  title: string;
  meta: string;
  tags: string;
  image: string;
  slug: string;
};

export type Stage = {
  number: string;
  title: string;
  text: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  services: string;
  image: string;
  project?: string;
};

export type SiteDict = {
  lang: Locale;
  dir: "ltr" | "rtl";
  name: string;
  logo: string;
  menu: string;
  close: string;
  consult: string;
  themeLabel: string;
  nav: LinkItem[];
  serviceNav: LinkItem[];
  contact: {
    phone1: string;
    phone2: string;
    email: string;
    company: string;
    address: string;
    postal: string;
    nationalId: string;
    hours?: string;
  };
  footer: {
    tagline: string;
    sitemap: string;
    contact: string;
    company: string;
    services: string;
    ctaTitle: string;
    ctaText: string;
    email: string;
    button: string;
    findUs: string;
    credit: string;
  };
};

export type HomeDict = {
  hero: {
    label: string;
    links: LinkItem[];
    scroll: string;
    cta?: LinkItem;
    titleTop: { gradient: string; rest: string };
    titleSecond: string;
    band: { index: string; caption: string };
    lead?: string;
    reasons?: string[];
  };
  about: {
    tag: string;
    title: string;
    lead: string;
    values: { number: string; title: string; text: string }[];
    cta: string;
    image: string;
    marquee: string;
    caption?: string;
    stats?: string;
  };
  solutions: {
    tag: string;
    title: string;
    lead: string;
    note?: string;
    cta: string;
    list: Service[];
  };
  clientZone: {
    tag: string;
    titleLines: string[];
    question: string;
    text: string;
    cta: string;
    note?: string;
    caption?: string;
  };
  process: {
    tag: string;
    title: string;
    text: string;
    visual: string;
    stages: Stage[];
    note?: string;
  };
  projects: {
    tag: string;
    title: string;
    all: string;
    more: string;
    list: ProjectCard[];
  };
  management: {
    tag: string;
    quote: string;
    people: { name: string; role?: string }[];
    image: string;
    credentials?: string;
  };
  testimonials: {
    tag: string;
    title: string;
    counter: string;
    letter: string;
    list: Testimonial[];
    join: string;
    cta: string;
  };
};
