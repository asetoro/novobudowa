export type AboutContent = {
  hero: { eyebrow: string; word: string; caption: string };
  intro: { eyebrow: string; title: string; text: string; meta: string };
  stats: { value: string; label: string }[];
  statsNote: string;
  history: { eyebrow: string; title: string; paragraphs: string[] };
  registration: { label: string; value: string }[];
  principles: { eyebrow: string; title: string; columns: { label: string; text: string }[] };
  licences: { eyebrow: string; title: string; items: { label: string; text: string }[] };
  leadership: {
    eyebrow: string;
    title: string;
    note: string;
    people: { number: string; initials: string; name: string; role: string; dept: string }[];
    footnote: string;
  };
};

export const about: { en: AboutContent; fa: AboutContent } = {
  en: {
    hero: {
      eyebrow: "OUR SERVICES",
      word: "about",
      caption: "ABOUT / ISTA MEHRAZAN MANDEGAR · EST. 1393",
    },
    intro: {
      eyebrow: "ABOUT THE PRACTICE \\",
      title: "Engineering that outlasts the building itself.",
      text:
        "A Tehran consulting practice working across architecture, structure, MEP, seismic retrofit and project management — one integrated team from feasibility to handover.",
      meta: "TEHRAN, IRAN · 25 SPECIALISTS REG. 467525 · NATIONAL ID 14004709710",
    },
    stats: [
      { value: "11+", label: "YEARS OF PRACTICE" },
      { value: "18+", label: "YEARS OF LEADERSHIP" },
      { value: "120,000 m²", label: "DESIGNED & SUPERVISED" },
      { value: "35+", label: "MAJOR PROJECTS" },
      { value: "25", label: "SPECIALISTS" },
      { value: "100%", label: "CLIENT SATISFACTION" },
    ],
    statsNote: "2014 — 2026 / ALL DISCIPLINES IN-HOUSE",
    history: {
      eyebrow: "01 — HISTORY",
      title: "From four engineers to a 25-person practice.",
      paragraphs: [
        "ISTA Mehrazan Mandegar was registered in Tehran on 13 Bahman 1393 (2 February 2015) under company number 467525. The founding group came out of the leading civil, architecture, mechanical and electrical programmes in the country, with years of design and site experience on national projects.",
        "The name states the brief: Ista — stability and resistance; Mehrazan — the old Persian word for architects; Mandegar — what endures. Three words for one ambition: structures that stay safe, beautiful and valuable over time.",
      ],
    },
    registration: [
      { label: "FOUNDED", value: "1393 / 2015" },
      { label: "REG. NUMBER", value: "467525" },
      { label: "NATIONAL ID", value: "14004709710" },
      { label: "ECONOMIC CODE", value: "411497635589" },
    ],
    principles: {
      eyebrow: "02 — WHAT WE STAND FOR",
      title: "Vision, mission and the values we do not trade.",
      columns: [
        {
          label: "VISION",
          text:
            "To be the reference practice for integrated consulting engineering in Iran and the region — a name that means flawless quality, absolute safety, creative design and economic efficiency.",
        },
        {
          label: "MISSION",
          text:
            "To combine current engineering knowledge, digital BIM workflows and committed specialists so every project improves urban quality and safety while delivering the highest return for the client.",
        },
        {
          label: "VALUES",
          text:
            "Honesty and professional transparency. Safety without compromise. Sustainable, low-energy architecture. Continuous learning and innovation.",
        },
      ],
    },
    licences: {
      eyebrow: "03 — LICENCES & SYSTEMS",
      title: "Qualified, registered, and independently audited.",
      items: [
        {
          label: "CONSULTANCY QUALIFICATION",
          text: "Plan & Budget Organization — building and urban development group.",
        },
        {
          label: "LEGAL PRACTICE LICENCE",
          text:
            "Ministry of Roads / Tehran Engineering Council — architecture, civil, mechanical, electrical.",
        },
        {
          label: "SOCIETY MEMBERSHIP",
          text: "Iranian Society of Consulting Engineers — active, professional-code member.",
        },
        {
          label: "INTEGRATED MANAGEMENT (IMS)",
          text: "ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018 · PMBOK-aligned.",
        },
      ],
    },
    leadership: {
      eyebrow: "04 — LEADERSHIP",
      title: "Six departments, six owners.",
      note:
        "Each department head is a base-one licensed engineer in their discipline — design, calculation and supervision.",
      people: [
        {
          number: "01",
          initials: "A.R",
          name: "Alireza Rezaei",
          role: "CEO / Board member",
          dept: "STRUCTURE / MANAGEMENT",
        },
        {
          number: "02",
          initials: "M.H.",
          name: "Mohammad Hossein Karimi",
          role: "Chairman / Architecture director",
          dept: "ARCHITECTURE",
        },
        {
          number: "03",
          initials: "S.M",
          name: "Sara Mahmoudi",
          role: "Vice-chair / Planning & MC",
          dept: "PLANNING / PMO",
        },
        {
          number: "04",
          initials: "A.J",
          name: "Amirhossein Jalali",
          role: "Mechanical department head",
          dept: "MECHANICAL",
        },
        {
          number: "05",
          initials: "R.K",
          name: "Reza Kazemi",
          role: "Electrical & smart systems",
          dept: "ELECTRICAL / BMS",
        },
        {
          number: "06",
          initials: "M.H",
          name: "Maryam Hosseini",
          role: "QS, estimation & QA/QC",
          dept: "COST / QUALITY",
        },
      ],
      footnote: "Full CVs, project records and licences available in the handoff documentation.",
    },
  },
  fa: {
    hero: {
      eyebrow: "خدمات ما",
      word: "درباره",
      caption: "درباره / ایستا مهرازان ماندگار · تأسیس ۱۳۹۳",
    },
    intro: {
      eyebrow: "دربارهٔ ما \\",
      title: "مهندسی که از خودِ ساختمان بیشتر می‌ماند.",
      text:
        "یک دفتر مهندسی مشاور در تهران که در معماری، سازه، تأسیسات، بهسازی لرزه‌ای و مدیریت طرح کار می‌کند — یک تیم یکپارچه از امکان‌سنجی تا تحویل.",
      meta: "تهران، ایران · ۲۵ متخصص ثبت ۴۶۷۵۲۵ · شناسهٔ ملی ۱۴۰۰۴۷۰۹۷۱۰",
    },
    stats: [
      { value: "۱۱+", label: "سال فعالیت" },
      { value: "۱۸+", label: "سال تجربهٔ مدیریت" },
      { value: "۱۲۰٬۰۰۰ m²", label: "زیربنای طراحی و نظارت" },
      { value: "۳۵+", label: "پروژهٔ بزرگ" },
      { value: "۲۵", label: "متخصص" },
      { value: "۱۰۰٪", label: "رضایت کارفرما" },
    ],
    statsNote: "۱۳۹۳ — ۱۴۰۵ / همهٔ رشته‌ها در یک تیم",
    history: {
      eyebrow: "۰۱ — تاریخچه",
      title: "از چهار مهندس تا تیمی ۲۵ نفره.",
      paragraphs: [
        "شرکت مهندسین مشاور ایستا مهرازان ماندگار در ۱۳ بهمن ۱۳۹۳ (۲ فوریه ۲۰۱۵) با شمارهٔ ثبت ۴۶۷۵۲۵ در تهران به ثبت رسید. هستهٔ اولیهٔ شرکت از فارغ‌التحصیلان رشته‌های عمران، معماری، مکانیک و برق دانشگاه‌های برتر کشور شکل گرفت که سال‌ها تجربهٔ طراحی و اجرا در پروژه‌های ملی داشتند.",
        "نام شرکت همان مأموریت است: «ایستا» نماد پایداری و استحکام؛ «مهرازان» واژهٔ کهن پارسی برای معماران؛ «ماندگار» آنچه در گذر زمان می‌ماند. سه واژه برای یک آرمان: سازه‌هایی که ایمن، زیبا و ارزشمند بمانند.",
      ],
    },
    registration: [
      { label: "تأسیس", value: "۱۳۹۳ / ۲۰۱۵" },
      { label: "شمارهٔ ثبت", value: "۴۶۷۵۲۵" },
      { label: "شناسهٔ ملی", value: "۱۴۰۰۴۷۰۹۷۱۰" },
      { label: "کد اقتصادی", value: "۴۱۱۴۹۷۶۳۵۵۸۹" },
    ],
    principles: {
      eyebrow: "۰۲ — آنچه به آن پایبندیم",
      title: "چشم‌انداز، مأموریت و ارزش‌هایی که بر آنها معامله نمی‌کنیم.",
      columns: [
        {
          label: "چشم‌انداز",
          text:
            "مرجع برتر مهندسی مشاور یکپارچه در ایران و منطقه باشیم؛ نامی که با کیفیت بی‌عیب، ایمنی مطلق، طراحی خلاق و بهره‌وری اقتصادی شناخته شود.",
        },
        {
          label: "مأموریت",
          text:
            "دانش روز مهندسی، گردش‌کار دیجیتال BIM و متخصصان متعهد را چنان به کار بگیریم که هر پروژه کیفیت و ایمنی شهری را ارتقا دهد و بیشترین بازگشت را برای کارفرما بسازد.",
        },
        {
          label: "ارزش‌ها",
          text:
            "صداقت و شفافیت حرفه‌ای. ایمنی بدون مصالحه. معماری پایدار و کم‌مصرف. یادگیری و نوآوری مستمر.",
        },
      ],
    },
    licences: {
      eyebrow: "۰۳ — مجوزها و سیستم‌ها",
      title: "صلاحیت‌دار، ثبت‌شده و ممیزی‌شده.",
      items: [
        {
          label: "صلاحیت خدمات مشاوره",
          text: "سازمان برنامه و بودجه — گروه ساختمان و شهرسازی.",
        },
        {
          label: "پروانهٔ اشتغال حقوقی",
          text: "وزارت راه و شهرسازی / نظام مهندسی تهران — معماری، عمران، مکانیک، برق.",
        },
        {
          label: "عضویت در جامعهٔ مهندسان مشاور",
          text: "عضو فعال و متعهد به ضوابط حرفه‌ای.",
        },
        {
          label: "سیستم مدیریت یکپارچه (IMS)",
          text: "ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018 · منطبق با PMBOK.",
        },
      ],
    },
    leadership: {
      eyebrow: "۰۴ — مدیریت",
      title: "شش دپارتمان، شش مسئول.",
      note: "هر مدیر دپارتمان، مهندس پایه یک همان رشته است — طراحی، محاسبه و نظارت.",
      people: [
        {
          number: "۰۱",
          initials: "ع.ر",
          name: "علیرضا رضایی",
          role: "مدیرعامل / عضو هیئت‌مدیره",
          dept: "سازه / مدیریت",
        },
        {
          number: "۰۲",
          initials: "م.ک",
          name: "محمدحسین کریمی",
          role: "رئیس هیئت‌مدیره / مدیر معماری",
          dept: "معماری",
        },
        {
          number: "۰۳",
          initials: "س.م",
          name: "سارا محمودی",
          role: "نایب‌رئیس / برنامه‌ریزی و مدیریت طرح",
          dept: "برنامه‌ریزی / PMO",
        },
        {
          number: "۰۴",
          initials: "ا.ج",
          name: "امیرحسین جلالی",
          role: "مدیر دپارتمان مکانیک",
          dept: "مکانیک",
        },
        {
          number: "۰۵",
          initials: "ر.ک",
          name: "رضا کاظمی",
          role: "تأسیسات برقی و هوشمندسازی",
          dept: "برق / BMS",
        },
        {
          number: "۰۶",
          initials: "م.ح",
          name: "مریم حسینی",
          role: "متره، برآورد و QA/QC",
          dept: "هزینه / کیفیت",
        },
      ],
      footnote: "رزومهٔ کامل، سوابق پروژه و مجوزها در مستندات تحویل موجود است.",
    },
  },
};
