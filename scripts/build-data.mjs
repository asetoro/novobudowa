import { readFileSync, writeFileSync } from "node:fs";

const raw = JSON.parse(
  readFileSync(new URL("../site-data.json", import.meta.url), "utf8"),
);
const modules = raw.data.content;

const decode = (s = "") =>
  s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&oacute;/g, "ó")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const iconMap = {
  "1747315137-icon_sliding-window_test-matt.svg": "/media/icon-sliding.svg",
  "1747309317-icon_thin-frame-windows.svg": "/media/icon-invisible.svg",
  "1747309317-icon_picture-window.svg": "/media/icon-picture.svg",
  "1703157930-icon_thin-frame-windows_1.svg": "/media/icon-thin.svg",
  "1747309317-icon_facade_windows.svg": "/media/icon-facade.svg",
  "1747309317-icon_frameless-windows.svg": "/media/icon-frameless.svg",
  "1747309317-icon_winter-gardens.svg": "/media/icon-winter.svg",
  "1747309317-icon_glazing-in-roof.svg": "/media/icon-roof.svg",
  "1747309317-icon_external-blinds.svg": "/media/icon-blinds.svg",
  "1701787674-icon_all_windows-v01.svg": "/media/icon-all.svg",
};
const icon = (url = "") =>
  iconMap[url.split("/").pop()] ?? "/media/icon-all.svg";

const projectMeta = {
  "rezydencja-lesna": {
    cover: "/media/project-ser.webp",
    video: "/media/ser.mp4",
    description:
      "Rezydencja ukryta wśród drzew, zaprojektowana wokół szerokiego widoku na las. Zastosowaliśmy tu cienkoramowe okna przesuwne o zlicowanym progu, witryny bezsłupowe oraz niewidoczne skrzydła, dzięki którym elewacja pozostaje jednolitą taflą szkła. Każdy detal — od ukrytych zawiasów po odwodnienie — został dopasowany do indywidualnego projektu architektonicznego.",
  },
  "panoramiczne-okna-przesuwne": {
    cover: "/media/project-mat.webp",
    video: "/media/mat.mp4",
    description:
      "Parterowy dom, w którym granica między wnętrzem a ogrodem praktycznie przestaje istnieć. Panoramiczne okna przesuwne o szerokich skrzydłach i zlicowanym progu otwierają salon na taras, a wielkoformatowe przeszklenia doświetlają strefę dzienną. Całość uzupełniają niewidoczne skrzydła w elewacji ogrodowej.",
  },
  "wyjatkowa-fasada-samonosna": {
    cover: "/media/project-phili.webp",
    video: "/media/phili.mp4",
    description:
      "Nowoczesna bryła z dominującą, samonośną fasadą szklaną. Konstrukcja nie wymaga dodatkowego szkieletu — szyby przenoszą obciążenia, a stalowe łączniki pozostają ukryte. Efektem jest lekka, niemal przezroczysta elewacja, która o zmroku zmienia budynek w latarnię.",
  },
  "ogromne-okno-kolankowe": {
    cover: "/media/project-ls.webp",
    video: "/media/ls.mp4",
    description:
      "Odważny projekt z ogromnym oknem kolankowym, które obejmuje jednocześnie ścianę i połać dachu. Przeszklenia dachowe wykonano w systemie fasad aluminiowo-szklanych, z indywidualnie projektowanymi detalami i odwodnieniem. Rozwiązanie, które wymagało precyzyjnej współpracy z konstruktorem i ekipą montażową.",
  },
};

const solutions = modules[2].solutions.map((s) => ({
  slug: s.slug,
  name: s.name,
  icon: icon(s.pictogram?.url),
  description: decode(s.description),
  short: decode(s.description).split(/(?<=[.!?])\s/)[0] ?? "",
}));

const projects = modules[5].chooseRealizations.map((p) => ({
  slug: p.slug,
  title: p.realizationTitle,
  location: p.location,
  project: p.project,
  cover: projectMeta[p.slug]?.cover ?? "/media/project-ser.webp",
  video: projectMeta[p.slug]?.video ?? "/media/ser.mp4",
  description: projectMeta[p.slug]?.description ?? "",
  filters: p.filters.map((f) => f.filterName),
}));

const testimonials = modules[7].opinions.map((o, i) => ({
  author: o.author,
  quote: decode(o.opinion),
  google: o.opinionLink,
  project: o.linkToRealization?.realizationTitle,
  projectSlug: o.linkToRealization?.slug,
  solutions: o.solutionFilters.map((f) => f.filterName),
  image: [
    "/media/opinion.jpg",
    "/media/project-mat.webp",
    "/media/project-phili.webp",
    "/media/project-ls.webp",
    "/media/project-ser.webp",
    "/media/project-mat.webp",
    "/media/project-ls.webp",
    "/media/project-phili.webp",
    "/media/project-ser.webp",
  ][i],
}));

const values = modules[1].values.map((v) => ({
  title: v.header,
  text: v.subheader.trim(),
}));

const stages = modules[4].stages.map((s, i) => ({
  number: String(i + 1).padStart(2, "0"),
  title: s.title,
  text: s.description,
}));

const footer = raw.footer;

export const data = {
  site: {
    name: "NOVOBUDOWA",
    title: "Okna Kraków dla najbardziej wymagających | NOVOBUDOWA",
    description:
      "NOVOBUDOWA - lider w kategorii okna Kraków: witryny bezsłupowe, okna wielkoformatowe, przesuwne i cienkoramowe, nowoczesne przeszklenia i osłony.",
    phone1: "+48 12 307 65 62",
    phone2: "+48 731 25 65 62",
    email: footer.email,
    company: "NOVOBUDOWA Sp. z o.o.",
    address: "ul. Zaborska 1, 31-354 Kraków",
    nip: "NIP: 513 023 28 46",
    socials: raw.globals.socialsItems.map((s) => ({
      label: s.shortcut,
      href: s.url,
      icon: `/media/${
        { ig: "instagram.svg", fb: "facebook.svg", yt: "youtube.svg" }[
          s.shortcut
        ]
      }`,
    })),
    gradient: "/media/gradient.webp",
    logo: "/media/logo.svg",
  },
  nav: [
    { label: "o firmie", href: "/o-firmie" },
    { label: "jak pracujemy", href: "/jak-pracujemy" },
    { label: "rozwiązania", href: "/rozwiazania" },
    { label: "realizacje", href: "/realizacje" },
    { label: "strefa architekta", href: "/strefa-architekta" },
    { label: "kontakt", href: "/kontakt" },
  ],
  values,
  about: {
    tag: modules[1].tag,
    header: decode(modules[1].header),
    description: decode(modules[1].description),
    image: "/media/about.webp",
    buttonLabel: modules[1].buttonLabel,
  },
  solutions,
  architect: {
    tag: modules[3].tag,
    header: decode(modules[3].header),
    subheader: decode(modules[3].subheader),
    description: decode(modules[3].description),
    image: "/media/architect.svg",
    buttonText: modules[3].buttonText,
    buttonLink: "/strefa-architekta",
  },
  process: {
    tag: modules[4].tag,
    header: modules[4].header,
    description: decode(modules[4].description),
    buttonText: modules[4].buttonText,
    stages,
  },
  projects,
  management: {
    tag: modules[6].tag,
    quote: decode(modules[6].description),
    image: "/media/management.webp",
    people: [
      { name: modules[6].linkedinText1, href: modules[6].linkedinLink1 },
      { name: modules[6].linkedinText2, href: modules[6].linkedinLink2 },
    ],
  },
  testimonials,
  footer: {
    header: decode(footer.header),
    bottomText: decode(footer.bottomText),
    email: footer.email,
    sitemapHeader: footer.sitemapHeader,
    sitemapLinks: footer.sitemapLinks.map((l) => ({
      label: l.singlePageName,
      href: `/${l.slug}`,
    })),
    contactHeader: footer.contactHeader,
    contactText: decode(footer.contactText),
    companyHeader: footer.showroomHeader,
    companyText: decode(footer.showroomText),
    solutionsHeader: footer.solutionsHeader,
    solutionsLinks: footer.solutionsLinks.map((l) => ({
      label: l.pageName,
      href: `/rozwiazania/${l.slug}`,
    })),
    buttonText: footer.buttonText,
    findUs: footer.findUs,
    designedAndDeveloped: decode(footer.designedAndDeveloped),
    buttonLink: "/kontakt",
  },
  cookies: {
    header: raw.cookies.header,
    description: decode(raw.cookies.description),
    configButton: raw.cookies.configButton,
    acceptAllButton: raw.cookies.acceptAllButton,
    acceptSelectedButton: raw.cookies.acceptSelectedButton,
  },
};

const header = `// This file is generated from the original site data by scripts/build-data.mjs.
// Content is used here for a layout clone / demo.

export type Solution = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  short: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  project: string;
  cover: string;
  video: string;
  description: string;
  filters: string[];
};

export type Testimonial = {
  author: string;
  quote: string;
  google: string;
  project?: string;
  projectSlug?: string;
  solutions: string[];
  image: string;
};

export type Stage = { number: string; title: string; text: string };

`;

writeFileSync(
  new URL("../src/data/site.ts", import.meta.url),
  header + `export const data = ${JSON.stringify(data, null, 2)};\n`,
);
console.log("Wrote src/data/site.ts");
console.log({
  solutions: solutions.length,
  projects: projects.length,
  testimonials: testimonials.length,
  stages: stages.length,
});
