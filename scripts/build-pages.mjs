import fs from "node:fs";
import path from "node:path";

const DATA = "figma-exports/05-prototype/data";
const OUT = "src/data/ista/content.ts";

const read = (slug) => JSON.parse(fs.readFileSync(path.join(DATA, `${slug}.json`), "utf8"));
const texts = (d) => d.nodes.filter((n) => n.t === "TEXT").sort((a, b) => a.y - b.y || a.x - b.x);
const named = (d, name) => texts(d).filter((n) => n.n === name);
const one = (d, name) => named(d, name)[0]?.v ?? "";
const all = (d, name) => named(d, name).map((n) => n.v);

const zip = (...lists) => lists[0].map((_, i) => lists.map((l) => l[i]?.v ?? ""));

function hero(d) {
  const eyebrows = named(d, "Hero eyebrow");
  return {
    word: one(d, "Hero word"),
    caption: one(d, "Band caption") || one(d, "Hero band caption"),
    eyebrow: eyebrows[0]?.v ?? one(d, "Hero eyebrow"),
    title: one(d, "Hero title"),
    lead: one(d, "Hero description"),
    meta: one(d, "Hero meta"),
  };
}

function cta(d) {
  return { title: one(d, "CTA title"), link: one(d, "CTA link") };
}

function servicePage(slug) {
  const d = read(slug);
  const blocks = zip(named(d, "Block number"), named(d, "Block heading"), named(d, "Block body"));
  return {
    ...hero(d),
    blocks: blocks.map(([number, title, text]) => ({ number, title, text })),
    facts: zip(named(d, "Fact label"), named(d, "Fact value")).map(([label, value]) => ({ label, value })),
    note: one(d, "Body note"),
    cta: cta(d),
    height: d.h,
  };
}

function servicesIndex(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    rows: zip(named(d, "Row number"), named(d, "Row title"), named(d, "Row desc"), named(d, "Row meta")).map(
      ([number, title, text, meta]) => ({ number, title, text, meta }),
    ),
    note: one(d, "Body note"),
    cta: cta(d),
    height: d.h,
  };
}

function servicesOverview(slug) {
  const d = read(slug);
  const deptNumbers = named(d, "Dept number");
  const deptTitles = named(d, "Dept title");
  const deptDescs = named(d, "Dept desc");
  const deptLinks = named(d, "Dept link");
  const leads = named(d, "Item lead");
  const bodies = named(d, "Item body");

  const departments = deptNumbers.map((n, i) => ({
    number: n.v,
    title: deptTitles[i]?.v ?? "",
    text: deptDescs[i]?.v ?? "",
    link: deptLinks[i]?.v ?? "",
    y: n.y,
    items: [],
  }));

  leads.forEach((lead, i) => {
    const owner = [...departments].reverse().find((dep) => dep.y <= lead.y);
    if (owner) owner.items.push({ title: lead.v, text: bodies[i]?.v ?? "" });
  });

  return {
    ...hero(d),
    intro: {
      label: one(d, "Intro label"),
      title: one(d, "Intro title"),
      text: one(d, "Intro text"),
    },
    index: all(d, "Index item"),
    departments: departments.map(({ y, ...rest }) => rest),
    note: one(d, "Body note"),
    height: d.h,
  };
}

const SLUGS = {
  architecture: "Architecture",
  villa: "Villa",
  facade: "Facade",
  interior: "Interior",
  renovation: "Renovation",
  "permit-build": "Permit-Build",
};

const PROJECT_SHORTS = {
  "dasi-villa": "Dasi",
  "hartouni-interior": "Hartouni",
  "karimi-residence": "Karimi",
  "mahmoudi-villa": "Mahmoudi",
};

const ARTICLES = {
  "government-can-regulate-property-pricing": "Pricing",
  "architecture-with-modern-technology": "Technology",
  "feng-shui": "Feng-Shui",
};

function projectsPage(slug) {
  const d = read(slug);
  const idx = named(d, "Project index");
  const titles = named(d, "Project title");
  return {
    word: one(d, "Hero word"),
    eyebrow: all(d, "Hero eyebrow")[0] ?? "",
    lead: one(d, "Portfolio lead"),
    count: one(d, "Portfolio count"),
    label: one(d, "Projects label"),
    title: one(d, "Projects title"),
    intro: one(d, "Projects intro"),
    filters: all(d, "Filter"),
    filterCount: one(d, "Filter count"),
    cards: zip(
      named(d, "Project index"),
      named(d, "Project caption"),
      named(d, "Project title"),
      named(d, "Project meta"),
      named(d, "Project tags"),
      named(d, "Project outcome"),
    ).map(([number, caption, title, meta, tags, outcome], i) => ({
      number,
      caption,
      title,
      meta,
      tags,
      outcome,
      hasImage: i % 2 === 0,
    })),
    loadMore: one(d, "Load more"),
    height: d.h,
  };
}

function ourWork(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    cards: zip(named(d, "Card number"), named(d, "Card title"), named(d, "Card meta")).map(
      ([number, title, meta]) => ({ number, title, meta }),
    ),
    note: one(d, "Body note"),
    cta: cta(d),
    height: d.h,
  };
}

function projectCase(slug) {
  const d = read(slug);
  const scopeTitles = named(d, "Scope item title");
  const scopeBodies = named(d, "Scope item body");
  return {
    back: one(d, "Back link"),
    eyebrow: one(d, "Project eyebrow"),
    title: one(d, "Project title"),
    meta: one(d, "Project meta"),
    year: one(d, "Project year"),
    facts: zip(named(d, "Fact label"), named(d, "Fact value")).map(([label, value]) => ({ label, value })),
    scopeLabel: one(d, "Scope label"),
    scopeTitle: one(d, "Scope title"),
    scope: scopeTitles.map((t, i) => ({ title: t.v, text: scopeBodies[i]?.v ?? "" })),
    outcome: {
      number: one(d, "Outcome number"),
      label: one(d, "Outcome label"),
      text: one(d, "Outcome text"),
    },
    galleryLabel: one(d, "Gallery label"),
    nextLabel: one(d, "Next label"),
    nextTitle: one(d, "Next title"),
    height: d.h,
  };
}

function projectShort(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    facts: zip(named(d, "Fact label"), named(d, "Fact value")).map(([label, value]) => ({ label, value })),
    blocks: zip(named(d, "Block number"), named(d, "Block heading"), named(d, "Block body")).map(
      ([number, title, text]) => ({ number, title, text }),
    ),
    note: one(d, "Body note"),
    cta: cta(d),
    height: d.h,
  };
}

function toolsPage(slug) {
  const d = read(slug);
  const numbers = named(d, "Group number");
  const titles = named(d, "Group title");
  const names = named(d, "Tool name");
  const uses = named(d, "Tool use");

  const groups = numbers.map((n, i) => ({ number: n.v, title: titles[i]?.v ?? "", y: n.y, tools: [] }));
  names.forEach((name) => {
    const group = [...groups].reverse().find((g) => g.y <= name.y);
    if (!group) return;
    const use = uses.find((u) => u.x === name.x && Math.abs(u.y - name.y - 20) < 30);
    group.tools.push({ name: name.v, use: use?.v ?? "" });
  });

  return {
    ...hero(d),
    intro: { label: one(d, "Intro label"), title: one(d, "Intro title"), text: one(d, "Intro text") },
    groups: groups.map(({ y, ...rest }) => rest),
    note: one(d, "Body note"),
    height: d.h,
  };
}

function credentialsPage(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    certLabel: one(d, "Cert label"),
    certTitle: one(d, "Cert title"),
    certNote: one(d, "Cert note"),
    certs: zip(named(d, "Cert num"), named(d, "Cert name"), named(d, "Cert issuer"), named(d, "Cert body")).map(
      ([number, name, issuer, body]) => ({ number, name, issuer, body }),
    ),
    testLabel: one(d, "Test label"),
    testTitle: one(d, "Test title"),
    quotes: zip(named(d, "Quote text"), named(d, "Quote author"), named(d, "Quote meta")).map(
      ([text, author, meta]) => ({ text, author, meta }),
    ),
    height: d.h,
  };
}

function journalPage(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    rows: zip(named(d, "Row number"), named(d, "Row title"), named(d, "Row desc"), named(d, "Row meta")).map(
      ([number, title, text, meta]) => ({ number, title, text, meta }),
    ),
    note: one(d, "Body note"),
    cta: cta(d),
    height: d.h,
  };
}

function articlePage(slug) {
  const d = read(slug);
  const hasQuote = named(d, "Quote text").length > 0;
  return {
    ...hero(d),
    blocks: zip(named(d, "Block number"), named(d, "Block heading"), named(d, "Block body")).map(
      ([number, title, text]) => ({ number, title, text }),
    ),
    quote: hasQuote
      ? {
          text: one(d, "Quote text"),
          author: one(d, "Quote author"),
          meta: one(d, "Quote meta"),
        }
      : null,
    note: one(d, "Body note"),
    cta: cta(d),
    height: d.h,
  };
}

function faqPage(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    label: one(d, "FAQ label"),
    items: zip(named(d, "FAQ num"), named(d, "FAQ q"), named(d, "FAQ a")).map(([number, question, answer]) => ({
      number,
      question,
      answer,
    })),
    note: one(d, "FAQ note"),
    height: d.h,
  };
}

function privacyPage(slug) {
  const d = read(slug);
  return {
    ...hero(d),
    label: one(d, "Legal label"),
    lead: one(d, "Legal lead"),
    sections: zip(named(d, "Legal number"), named(d, "Legal heading"), named(d, "Legal body")).map(
      ([number, title, text]) => ({ number, title, text }),
    ),
    note: one(d, "Legal note"),
    height: d.h,
  };
}

function contactPage(slug) {
  const d = read(slug);
  const founders = ["A", "B"].map((key) => ({
    name: one(d, `Founder name ${key}`),
    role: one(d, `Founder role ${key}`),
    mail: one(d, `Founder mail ${key}`),
  }));

  return {
    word: one(d, "Hero word"),
    eyebrow: one(d, "Eyebrow"),
    title: one(d, "Title"),
    intro: one(d, "Intro"),
    fields: all(d, "Field"),
    note: one(d, "Note"),
    formHint: one(d, "Form hint"),
    attachNote: one(d, "Attach note"),
    attach: one(d, "Attach"),
    attachSmall: one(d, "Attach small"),
    consent: one(d, "Consent"),
    submit: one(d, "Submit"),
    showroom: {
      label: one(d, "Showroom label"),
      lines: [one(d, "Showroom line 1"), one(d, "Showroom line 2"), one(d, "Showroom line 3")],
      contacts: one(d, "Showroom contacts"),
      emails: one(d, "Showroom e-mails"),
      address: one(d, "Showroom address"),
    },
    teamLabel: one(d, "Team label"),
    foundersWord: one(d, "Founders word"),
    founders,
    marquee: one(d, "Team marquee"),
    members: zip(
      named(d, "Member name"),
      named(d, "Member role"),
      named(d, "Member mail"),
      named(d, "Member phone"),
    ).map(([name, role, mail, phone]) => ({ name, role, mail, phone })),
    map: {
      label: one(d, "Map label"),
      city: one(d, "Map city"),
      cardLabel: one(d, "Card label"),
      address: one(d, "Card address"),
      phoneLabel: one(d, "Card phone label"),
      phone: one(d, "Card phone"),
      mailLabel: one(d, "Card mail label"),
      mail: one(d, "Card mail"),
      hours: one(d, "Card hours"),
      link: one(d, "Card link"),
      roads: one(d, "Map roads"),
      caption: one(d, "Map caption"),
    },
    tour: {
      label: one(d, "Tour label"),
      words: [one(d, "Tour word 1"), one(d, "Tour word 2")],
    },
    faq: {
      label: one(d, "FAQ label"),
      title: one(d, "FAQ title"),
      items: zip(named(d, "FAQ number"), named(d, "FAQ question")).map(([number, question]) => ({
        number,
        question,
      })),
    },
    social: {
      label: one(d, "Social label"),
      title: one(d, "Social title"),
      texts: all(d, "Social text"),
      handles: all(d, "Social handle"),
    },
    check: {
      label: one(d, "Check label"),
      others: [one(d, "Check other 1"), one(d, "Check other 2")],
    },
    footer: {
      labels: all(d, "Footer label"),
      phones: one(d, "Footer phones"),
      mail: one(d, "Footer mail"),
      company: one(d, "Footer company"),
      address: one(d, "Footer address"),
      tin: one(d, "Footer tin"),
      solutions: all(d, "Footer solution"),
      socials: all(d, "Footer social"),
      copyright: one(d, "Footer copyright"),
      legal: one(d, "Footer legal"),
    },
    height: d.h,
  };
}

function locale(lang) {
  const pages = {};
  for (const [key, frame] of Object.entries(SLUGS)) {
    pages[key] = servicePage(`${lang}-${frame}`);
  }
  const shorts = {};
  for (const [key, frame] of Object.entries(PROJECT_SHORTS)) {
    shorts[key] = projectShort(`${lang}-Project-${frame}`);
  }
  const articles = {};
  for (const [key, frame] of Object.entries(ARTICLES)) {
    articles[key] = articlePage(`${lang}-Article-${frame}`);
  }
  return {
    servicesOverview: servicesOverview(`${lang}-Services`),
    servicesIndex: servicesIndex(`${lang}-Services-Index`),
    servicePages: pages,
    projects: projectsPage(`${lang}-Projects`),
    ourWork: ourWork(`${lang}-Our-Work`),
    projectCase: projectCase(`${lang}-Project`),
    projectShorts: shorts,
    tools: toolsPage(`${lang}-Tools`),
    credentials: credentialsPage(`${lang}-Credentials`),
    journal: journalPage(`${lang}-Journal`),
    articles,
    faq: faqPage(`${lang}-FAQ`),
    privacy: privacyPage(`${lang}-Privacy`),
    contact: contactPage(`${lang}-Contact`),
  };
}

const content = { en: locale("EN"), fa: locale("FA") };

const header = `// Generated by scripts/build-pages.mjs from figma-exports/05-prototype/data/*.json
// Do not edit by hand: run \`node scripts/build-pages.mjs\` after changing the dumps.

`;
fs.writeFileSync(OUT, `${header}export const content = ${JSON.stringify(content, null, 2)} as const;\n`, "utf8");
console.log("wrote", OUT, fs.statSync(OUT).size, "bytes");
