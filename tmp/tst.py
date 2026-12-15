import io, re, pathlib

EN = '''    list: [
      {
        quote:
          "Working with ISTA Mehrazan Mandegar on the design and supervision of our headquarters was a distinct experience of engineering precision and professional commitment. Their structural optimisation and BIM coordination saved significant time and cost, and we would gladly recommend them to any client planning a demanding project.",
        author: "Tose'e va Omran Co.",
        services: "Architecture \\\\ Structural design \\\\ Supervision",
        image: "/media/ista/projects/p02.webp",
        project: "Headquarters \\u00b7 12,500 m\\u00b2 \\u00b7 14 floors",
      },
      {
        quote:
          "Our apartment was a full design-and-build package: layout, interior, materials and site supervision. The team solved the classic details we were worried about, and every change was priced before we approved it \\u2014 no surprises at handover.",
        author: "Mr. Karimi",
        services: "Interior design \\\\ Detail drawings \\\\ Supervision",
        image: "/media/ista/projects/g03.webp",
        project: "Karimi residence \\u00b7 Pasdaran \\u00b7 350 m\\u00b2",
      },
      {
        quote:
          "A modern single-storey villa on a 670 m\\u00b2 plot with a tight budget and a tight schedule. ISTA delivered the structure and facade without compromising the design, and coordinated the pool and landscape with the same team.",
        author: "Mr. Dasi",
        services: "Villa design \\\\ Facade \\\\ Construction",
        image: "/media/ista/site-dasi.webp",
        project: "Dasi villa \\u00b7 Kordan \\u00b7 120 m\\u00b2 built area",
      },
      {
        quote:
          "We asked for a calm, warm house with a strong facade. The result is exactly that, and the engineering behind it is honest: clear drawings, realistic costs and a supervision report after every site visit.",
        author: "Mr. Mahmoudi",
        services: "Architecture \\\\ Structure \\\\ Supervision",
        image: "/media/ista/site-mahmoudi.webp",
        project: "Mahmoudi villa",
      },
      {
        quote:
          "Retrofitting four active branches without closing a single counter was the real test. The condition survey, NDT and phased works were planned around banking hours, and each branch was handed back on schedule.",
        author: "Branches management",
        services: "Seismic retrofit \\\\ NDT \\\\ Interior redesign",
        image: "/media/ista/projects/g09.webp",
        project: "Bank branches \\u00b7 4,200 m\\u00b2 total",
      },
      {
        quote:
          "Post-tensioned slabs let us remove intermediate columns and gain 15% more parking in the same footprint. Coordination between architecture, structure and MEP happened on one model, so the site never waited for an answer.",
        author: "Negin Niavaran Development",
        services: "Post-tensioned slabs \\\\ Shoring 20 m \\\\ BIM",
        image: "/media/ista/projects/p16.webp",
        project: "Niavaran commercial complex \\u00b7 18,000 m\\u00b2",
      },
      {
        quote:
          "A 22-storey tower needs discipline more than ideas. From the shear-wall core to the U-Boot slabs and the parking jet fans, everything was coordinated before pouring, and the project control reports kept financing on track.",
        author: "Chitgar Horizon",
        services: "Structural design \\\\ MEP \\\\ Project control",
        image: "/media/ista/projects/p14.webp",
        project: "Chitgar tower \\u00b7 32,000 m\\u00b2 \\u00b7 22 floors",
      },
      {
        quote:
          "They designed the clinic around our surgical programme, not around a catalogue of rooms. Clean and dirty flows, medical gases and HVAC were resolved in phase one, which saved us a second round of permits.",
        author: "Saadatabad clinic",
        services: "Healthcare architecture \\\\ MEP \\\\ Permit",
        image: "/media/ista/projects/p15.webp",
        project: "Clinic & surgical centre",
      },
      {
        quote:
          "A school has to be safe, bright and durable. The team delivered the structural and MEP design on time for the permit submission and stayed available through construction, including the value-engineering round we asked for.",
        author: "Danesh school complex",
        services: "Architecture \\\\ Structure \\\\ MEP",
        image: "/media/ista/projects/p11.webp",
        project: "Danesh school \\u00b7 education",
      },
    ],
'''

FA = '''    list: [
      {
        quote:
          "همکاری با مهندسین مشاور ایستا مهرازان ماندگار در طراحی و نظارت ساختمان مرکزی، تجربه‌ای متمایز از دقت مهندسی و تعهد حرفه‌ای بود. راهکارهای این مشاور در بهینه‌سازی سازه و هماهنگی نقشه‌ها در محیط BIM، منجر به صرفه‌جویی قابل توجهی در زمان و هزینه‌های اجرایی پروژه شد.",
        author: "شرکت توسعه و عمران",
        services: "معماری \\u00b7 طراحی سازه \\u00b7 نظارت",
        image: "/media/ista/projects/p02.webp",
        project: "ساختمان مرکزی توسعه و عمران \\u00b7 ۱۲٬۵۰۰ مترمربع \\u00b7 ۱۴ طبقه",
      },
      {
        quote:
          "کار ما از طراحی داخلی شروع شد و تا نظارت اجرا ادامه داشت. جزئیات کلاسیک که نگرانشان بودیم با دقت حل شد و هر تغییر قبل از تأیید، قیمت‌گذاری شد؛ در تحویل هیچ غافلگیری‌ای نداشتیم.",
        author: "آقای کریمی",
        services: "طراحی داخلی \\u00b7 نقشه‌های اجرایی \\u00b7 نظارت",
        image: "/media/ista/projects/g03.webp",
        project: "واحد مسکونی کریمی \\u00b7 پاسداران \\u00b7 ۳۵۰ مترمربع",
      },
      {
        quote:
          "ویلای یک‌طبقهٔ مدرن روی زمینی ۶۷۰ متری، با بودجه و زمان محدود. ایستا سازه و نما را بدون مصالحه با طراحی تحویل داد و استخر و محوطه را هم با همان تیم هماهنگ کرد.",
        author: "آقای داسی",
        services: "طراحی ویلا \\u00b7 نما \\u00b7 اجرا",
        image: "/media/ista/site-dasi.webp",
        project: "ویلای داسی \\u00b7 کردان \\u00b7 ۱۲۰ مترمربع زیربنا",
      },
      {
        quote:
          "خانه‌ای آرام و گرم با نمای مشخص می‌خواستیم؛ نتیجه دقیقاً همین شد و مهندسی پشت آن شفاف بود: نقشه‌های روشن، برآورد واقعی و گزارش نظارت بعد از هر بازدید.",
        author: "آقای محمودی",
        services: "معماری \\u00b7 سازه \\u00b7 نظارت",
        image: "/media/ista/site-mahmoudi.webp",
        project: "ویلای محمودی",
      },
      {
        quote:
          "بهسازی چهار شعبهٔ فعال بدون بستن حتی یک باجه، آزمون واقعی بود. برداشت وضع موجود، تست‌های NDT و فازبندی کارها حول ساعات بانک برنامه‌ریزی شد و هر شعبه طبق زمان‌بندی تحویل داده شد.",
        author: "مدیریت شعب بانک",
        services: "بهسازی لرزه‌ای \\u00b7 تست NDT \\u00b7 بازطراحی داخلی",
        image: "/media/ista/projects/g09.webp",
        project: "شعب منتخب بانک \\u00b7 مجموعاً ۴٬۲۰۰ مترمربع",
      },
      {
        quote:
          "با دال‌های پس‌کشیده ستون‌های میانی حذف شد و در همان زیربنا ۱۵٪ پارکینگ بیشتر به دست آمد. هماهنگی معماری، سازه و تأسیسات روی یک مدل انجام شد و کارگاه هیچ‌وقت منتظر جواب نماند.",
        author: "توسعهٔ نیاوران نگین",
        services: "دال پس‌کشیده \\u00b7 پایدارسازی ۲۰ متر \\u00b7 BIM",
        image: "/media/ista/projects/p16.webp",
        project: "مجتمع تجاری نیاوران \\u00b7 ۱۸٬۰۰۰ مترمربع",
      },
      {
        quote:
          "برج ۲۲ طبقه بیش از ایده، به نظم نیاز دارد. از هستهٔ برشی تا دال‌های U-Boot و جت‌فن‌های پارکینگ، همه‌چیز قبل از بتن‌ریزی هماهنگ شد و گزارش‌های کنترل پروژه تأمین مالی را منظم نگه داشت.",
        author: "افق چیتگر",
        services: "طراحی سازه \\u00b7 تأسیسات \\u00b7 کنترل پروژه",
        image: "/media/ista/projects/p14.webp",
        project: "برج چیتگر \\u00b7 ۳۲٬۰۰۰ مترمربع \\u00b7 ۲۲ طبقه",
      },
      {
        quote:
          "کلینیک را بر اساس برنامهٔ جراحی ما طراحی کردند، نه بر اساس فهرست اتاق‌ها. مسیرهای تمیز و آلوده، گازهای طبی و هواساز در فاز یک حل شد و یک دور کامل تمدید مجوز از ما گرفته شد.",
        author: "کلینیک سعادت‌آباد",
        services: "معماری درمانی \\u00b7 تأسیسات \\u00b7 جواز",
        image: "/media/ista/projects/p15.webp",
        project: "کلینیک و مرکز جراحی",
      },
      {
        quote:
          "مدرسه باید ایمن، روشن و بادوام باشد. تیم، طراحی سازه و تأسیسات را به‌موقع برای پروندهٔ جواز تحویل داد و تا پایان اجرا همراه بود، از جمله دور مهندسی ارزشی که خواستیم.",
        author: "مجتمع آموزشی دانش",
        services: "معماری \\u00b7 سازه \\u00b7 تأسیسات",
        image: "/media/ista/projects/p11.webp",
        project: "مجتمع آموزشی دانش",
      },
    ],
'''

for path, block in [('src/data/ista/en.ts', EN), ('src/data/ista/fa.ts', FA)]:
    p = pathlib.Path(path)
    s = p.read_text(encoding='utf-8')
    start = s.find('    list: [', s.find('testimonials:'))
    end = s.find('    join:', start)
    if start < 0 or end < 0:
        print('markers not found', path, start, end); continue
    s = s[:start] + block + s[end:]
    p.write_text(s, encoding='utf-8')
    print('ok', path)
