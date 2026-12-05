// This file is generated from the original site data by scripts/build-data.mjs.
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

export const data = {
  site: {
    name: "NOVOBUDOWA",
    title: "Okna Kraków dla najbardziej wymagających | NOVOBUDOWA",
    description:
      "NOVOBUDOWA - lider w kategorii okna Kraków: witryny bezsłupowe, okna wielkoformatowe, przesuwne i cienkoramowe, nowoczesne przeszklenia i osłony.",
    phone1: "+48 12 307 65 62",
    phone2: "+48 731 25 65 62",
    email: "kontakt@novobudowa.pl",
    company: "NOVOBUDOWA Sp. z o.o.",
    address: "ul. Zaborska 1, 31-354 Kraków",
    nip: "NIP: 513 023 28 46",
    socials: [
      {
        label: "ig",
        href: "https://www.instagram.com/novobudowa_okna/",
        icon: "/media/instagram.svg",
      },
      {
        label: "fb",
        href: "https://www.facebook.com/novobudowa/?locale=pl_PL",
        icon: "/media/facebook.svg",
      },
      {
        label: "yt",
        href: "https://www.youtube.com/channel/UCmlovcnIcVG6OTj2cT7mUig",
        icon: "/media/youtube.svg",
      },
    ],
    gradient: "/media/gradient.webp",
    logo: "/media/logo.svg",
  },
  nav: [
    {
      label: "o firmie",
      href: "/o-firmie",
    },
    {
      label: "jak pracujemy",
      href: "/jak-pracujemy",
    },
    {
      label: "rozwiązania",
      href: "/rozwiazania",
    },
    {
      label: "realizacje",
      href: "/realizacje",
    },
    {
      label: "strefa architekta",
      href: "/strefa-architekta",
    },
    {
      label: "kontakt",
      href: "/kontakt",
    },
  ],
  values: [
    {
      title: "Design",
      text: "Projektujemy niepowtarzalne, customowe konstrukcje okienne dostosowane do indywidualnej, niebanalnej architektury.",
    },
    {
      title: "Technologia",
      text: "Nie idziemy na żadne kompromisy w kwestiach technicznych i tworzymy trwałe, bezpieczne oraz bezawaryjne produkty.",
    },
    {
      title: "Montaż",
      text: "Mamy ogromne doświadczenie w wymagających montażach, na trudno dostępnych działkach i różnych lokalizacjach.",
    },
  ],
  about: {
    tag: "O nas",
    header: "Dostarczamy okna\ndla najbardziej wymagających",
    description:
      "Jesteśmy renomowanym dostawcą stolarki okiennej przeznaczonej do domów jednorodzinnych i rezydencji. Specjalizujemy się w nietypowej, indywidualnie projektowanej ślusarce aluminiowej oraz precyzyjnym montażu. Kompleksowo obsługujemy najbardziej wymagających inwestorów, biura projektowe oraz generalnych wykonawców. Nie składamy obietnic bez pokrycia, a posiadane zaplecze i doświadczenie pozwalają nam realizować projekty dla wielu nieosiągalne.",
    image: "/media/about.webp",
    buttonLabel: "więcej o nas",
  },
  solutions: [
    {
      slug: "okna-przesuwne",
      name: "Okna przesuwne",
      icon: "/media/icon-sliding.svg",
      description:
        "Okna przesuwne cieszą się niesłabnącą popularnością wśród inwestorów oraz projektantów, niezależnie od rodzaju budynku i stylu architektury. Ich głównymi zaletami są: próg zlicowany z podłogą, szeroki zakres możliwego do uzyskania światła przejścia oraz mnogość opcji konfiguracji. Okna przesuwne występują jako jedno i wielotorowe, obsługiwane ręcznie lub za pomocą napędów elektrycznych, ze skrzydłem chowanym w ścianie, z rozsuwanym narożnikiem oraz w wielu innych wariantach wykonania.",
      short:
        "Okna przesuwne cieszą się niesłabnącą popularnością wśród inwestorów oraz projektantów, niezależnie od rodzaju budynku i stylu architektury.",
    },
    {
      slug: "niewidoczne-skrzydla",
      name: "Niewidoczne skrzydła",
      icon: "/media/icon-invisible.svg",
      description:
        "Okna z niewidocznym i ukrytym skrzydłem są jednym z najnowszych trendów nowoczesnej architektury. To rozwieralno-uchylne okna, które od strony zewnętrznej wyglądają jak nieotwieralne, a ich ramy są przeznaczone do zabudowy w elewacji. Pozwala to na uzyskanie niezwykle spójnego, minimalistycznego efektu szyb pozbawionych ram i to pomimo łączenia ze sobą różnych typów konstrukcji o odmiennej budowie i przekrojach. Posiadają najwyższe parametry termoizolacyjne w swojej klasie.",
      short:
        "Okna z niewidocznym i ukrytym skrzydłem są jednym z najnowszych trendów nowoczesnej architektury.",
    },
    {
      slug: "okna-wielkoformatowe",
      name: "Okna wielkoformatowe",
      icon: "/media/icon-picture.svg",
      description:
        "Konstrukcje wielkoformatowe oraz panoramiczne są w ostatnich latach najpopularniejszą kategorią rozwiązań związanych z architekturą okien i znajdują swoje zastosowanie nawet w klasycznych projektach budynków. Tworzymy wielkogabarytowe przeszklenia stałe, przesuwne, z częściami otwieralnymi, z połączeniami bezsłupowymi i w wielu innych wariantach wykonania, wyposażając je w odpowiednie pakiety szybowe gwarantujące bezpieczeństwo użytkowników oraz ograniczające ryzyko wystąpienia samoistnych pęknięć szkła.",
      short:
        "Konstrukcje wielkoformatowe oraz panoramiczne są w ostatnich latach najpopularniejszą kategorią rozwiązań związanych z architekturą okien i znajdują swoje zastosowanie nawet w klasycznych projektach budynków.",
    },
    {
      slug: "okna-cienkoramowe",
      name: "Okna cienkoramowe",
      icon: "/media/icon-thin.svg",
      description:
        "To najbardziej ekskluzywne okna przesuwne, których ramy przeznaczone są do całkowitego ukrycia w elewacji budynku oraz wykończeniu wewnętrznym. Okna cienkoramowe posiadają bardzo wąskie słupki o szerokości nawet 25mm i pozwalają na wykonanie skrzydeł przesuwnych o monstrualnych gabarytach, które mogą być  obsługiwane za pomocą napędów elektrycznych. Występują również w niezwykle estetycznej i minimalistycznej wersji szczelinowej, w której próg zostaje wykończony tym samym materiałem co podłoga lub taras.",
      short:
        "To najbardziej ekskluzywne okna przesuwne, których ramy przeznaczone są do całkowitego ukrycia w elewacji budynku oraz wykończeniu wewnętrznym.",
    },
    {
      slug: "fasady-szklane",
      name: "Fasady szklane",
      icon: "/media/icon-facade.svg",
      description:
        "Fasady aluminiowo-szklane to wytrzymałe, wielkoformatowe konstrukcje pozwalające na uzyskiwanie przeszkleń całych ścian, elewacji, stropów lub części dachów w budynkach. Ich budowa umożliwia wykonanie oszkleń ścian osłonowych nieposiadających funkcji nośnej np. na szkieletach stalowych, dzięki czemu możliwości aranżacji architektonicznych są praktycznie nieograniczone. Fasady aluminiowe należą do rozwiązań projektowanych indywidualnie pod parametry konkretnego budynku i wymagają opracowania stosownej dokumentacji.",
      short:
        "Fasady aluminiowo-szklane to wytrzymałe, wielkoformatowe konstrukcje pozwalające na uzyskiwanie przeszkleń całych ścian, elewacji, stropów lub części dachów w budynkach.",
    },
    {
      slug: "witryny-bezslupowe",
      name: "Witryny bezsłupowe",
      icon: "/media/icon-frameless.svg",
      description:
        "Witryny bezsłupowe to designerskie okna nieotwieralne, w których konstrukcyjne słupki aluminiowe zostają zastąpione sklejanymi ze sobą szybami, co sprawia, że powstaje bardzo estetyczne, kilkucentymetrowe połączenie pomiędzy nimi zamiast nawet kilkunastucentymetrowego elementu z aluminium. Takie konstrukcje umożliwiają tworzenie wielometrowych ciągów okiennych, w których zestawy szybowe wyglądają jak jedna wielka tafla szkła, przedzielona subtelnymi czarnymi szczelinami. Mogą być wykonane np. jako Glass-Corner w zestawach narożnych oraz łączone z innymi rozwiązaniami jak np. okna z niewidocznym skrzydłem lub okna przesuwne.",
      short:
        "Witryny bezsłupowe to designerskie okna nieotwieralne, w których konstrukcyjne słupki aluminiowe zostają zastąpione sklejanymi ze sobą szybami, co sprawia, że powstaje bardzo estetyczne, kilkucentymetrowe połączenie pomiędzy nimi zamiast nawet kilkunastucentymetrowego elementu z aluminium.",
    },
    {
      slug: "ogrody-zimowe",
      name: "Ogrody zimowe",
      icon: "/media/icon-winter.svg",
      description:
        "Ogrody zimowe to częściowo lub całkowicie przeszklone pomieszczenia, które mogą zostać wykonane jako wolnostojące, połączone z budynkiem lub bezpośrednio wkomponowane w jego części. Te indywidualnie projektowane, prestiżowe rozwiązania znajdą zastosowanie dla wszystkich, którzy chcą cieszyć się komfortową przestrzenią życiową otwartą na otoczenie zewnętrzne niezależnie od pory roku i warunków atmosferycznych. Ogrody zimowe i oranżerie wykonywane są w spersonalizowanym stylu dostosowanym do architektury i cech charakterystycznych konkretnego budynku.",
      short:
        "Ogrody zimowe to częściowo lub całkowicie przeszklone pomieszczenia, które mogą zostać wykonane jako wolnostojące, połączone z budynkiem lub bezpośrednio wkomponowane w jego części.",
    },
    {
      slug: "przeszklenia-w-dachach",
      name: "Przeszklenia w dachach",
      icon: "/media/icon-roof.svg",
      description:
        "Przeszklenia w dachach to wyjątkowe, bardzo skomplikowane i wymagające rozwiązania, wykonywane zwykle z wykorzystaniem systemów fasad aluminiowo-szklanych. Mogą występować zarówno na dachach płaskich jak i skośnych, często w połączeniach kątowych lub z innymi oknami np. otwieralnymi, wpisanymi w części fasady. Okna będące przeszkleniami dachów projektuje się całkowicie indywidualnie, w znacznym stopniu dostosowując projekt konstrukcji budynku oraz jego dachu do planowanego przeszklenia.",
      short:
        "Przeszklenia w dachach to wyjątkowe, bardzo skomplikowane i wymagające rozwiązania, wykonywane zwykle z wykorzystaniem systemów fasad aluminiowo-szklanych.",
    },
    {
      slug: "oslony-przeciwsloneczne",
      name: "Osłony przeciwsłoneczne",
      icon: "/media/icon-blinds.svg",
      description:
        "Oferujemy rozbudowany katalog produktów z zakresu osłon przeciwsłonecznych, przeciwinsektowych oraz rozwiązań ograniczających nagrzewanie się pomieszczeń i zapewniających prywatność domownikom. Proponowane przez nas żaluzje fasadowe, rolety, screeny, refleksole, pergole, markizy, moskitiery oraz powłoki chemiczne i folie na szybach są dostosowane do poszczególnych konstrukcji okiennych oraz kompatybilne z planowaną automatyką budynku.",
      short:
        "Oferujemy rozbudowany katalog produktów z zakresu osłon przeciwsłonecznych, przeciwinsektowych oraz rozwiązań ograniczających nagrzewanie się pomieszczeń i zapewniających prywatność domownikom.",
    },
  ],
  architect: {
    tag: "Dla architektów",
    header: "Strefa architekta",
    subheader: "chcesz skonsultować\n\nswój projekt?",
    description:
      "Doskonale znamy i rozumiemy wyzwania, z jakimi mierzycie się Państwo w swojej codziennej pracy zawodowej i to właśnie z myślą o was oferujemy kompleksowe wsparcie merytoryczne dla architektów i biur projektowych, ukierunkowane na długofalowe efekty. Dla nas współpraca nad projektem, który będzie realizowany dopiero za kilka lat jest czymś całkowicie naturalnym, taka formuła to wręcz nasza specjalizacja.\n\nZapewniamy konsultacje techniczne i analizy, przygotowujemy wytyczne do projektów konstrukcji, opracowujemy szczegółowe rysunki detali, tworzymy i dostarczamy próbki wzornicze, wykonujemy kosztorysy koncepcyjne, organizujemy szkolenia oraz staramy się indywidualizować naszą współpracę w zależności od Państwa profilu działalności i bieżącego zapotrzebowania. Zapraszamy do kontaktu w sprawie współpracy!",
    image: "/media/architect.svg",
    buttonText: "dowiedz się więcej",
    buttonLink: "/strefa-architekta",
  },
  process: {
    tag: "Jak pracujemy",
    header: "Proces",
    description:
      "Zapraszamy do zapoznania się z wyjątkową, interaktywną prezentacją przedstawiającą krok, po kroku jak wygląda proces współpracy z NOVOBUDOWA.",
    buttonText: "jak pracujemy",
    stages: [
      {
        number: "01",
        title: "Analiza projektu",
        text: "Analiza techniczna i potwierdzenie założeń projektowych",
      },
      {
        number: "02",
        title: "Przygotowanie oferty",
        text: "Opracowanie wstępnego kosztorysu i zawarcie umowy",
      },
      {
        number: "03",
        title: "Inwentaryzacja budynku",
        text: "Pomiary, skanowanie i inwentaryzacja budynku",
      },
      {
        number: "04",
        title: "Produkcja",
        text: "Produkcja, kompletacja i transport na miejsce montażu",
      },
      {
        number: "05",
        title: "Montaż",
        text: "Montaż, regulacja i odbiór zamontowanych produktów",
      },
      {
        number: "06",
        title: "Opieka posprzedażowa",
        text: "Dodatkowa regulacja, serwis techniczny i opieka posprzedażowa",
      },
    ],
  },
  projects: [
    {
      slug: "rezydencja-lesna",
      title: "Rezydencja leśna",
      location: "woj. małopolskie",
      project: "URBAN Project",
      cover: "/media/project-ser.webp",
      video: "/media/ser.mp4",
      description:
        "Rezydencja ukryta wśród drzew, zaprojektowana wokół szerokiego widoku na las. Zastosowaliśmy tu cienkoramowe okna przesuwne o zlicowanym progu, witryny bezsłupowe oraz niewidoczne skrzydła, dzięki którym elewacja pozostaje jednolitą taflą szkła. Każdy detal — od ukrytych zawiasów po odwodnienie — został dopasowany do indywidualnego projektu architektonicznego.",
      filters: [
        "Okna cienkoramowe",
        "Witryny bezsłupowe",
        "Niewidoczne skrzydła",
        "Okna wielkoformatowe",
      ],
    },
    {
      slug: "panoramiczne-okna-przesuwne",
      title: "Panoramiczne okna przesuwne",
      location: "Kraków",
      project: "JCARCH",
      cover: "/media/project-mat.webp",
      video: "/media/mat.mp4",
      description:
        "Parterowy dom, w którym granica między wnętrzem a ogrodem praktycznie przestaje istnieć. Panoramiczne okna przesuwne o szerokich skrzydłach i zlicowanym progu otwierają salon na taras, a wielkoformatowe przeszklenia doświetlają strefę dzienną. Całość uzupełniają niewidoczne skrzydła w elewacji ogrodowej.",
      filters: [
        "Okna przesuwne",
        "Okna wielkoformatowe",
        "Niewidoczne skrzydła",
      ],
    },
    {
      slug: "wyjatkowa-fasada-samonosna",
      title: "Wyjątkowa fasada samonośna",
      location: "woj. małopolskie",
      project: "Brański Studio",
      cover: "/media/project-phili.webp",
      video: "/media/phili.mp4",
      description:
        "Nowoczesna bryła z dominującą, samonośną fasadą szklaną. Konstrukcja nie wymaga dodatkowego szkieletu — szyby przenoszą obciążenia, a stalowe łączniki pozostają ukryte. Efektem jest lekka, niemal przezroczysta elewacja, która o zmroku zmienia budynek w latarnię.",
      filters: [
        "Fasady szklane",
        "Okna przesuwne",
        "Okna wielkoformatowe",
        "Niewidoczne skrzydła",
      ],
    },
    {
      slug: "ogromne-okno-kolankowe",
      title: "Ogromne okno kolankowe",
      location: "woj. mazowieckie",
      project: "IN-CONSTRUCT",
      cover: "/media/project-ls.webp",
      video: "/media/ls.mp4",
      description:
        "Odważny projekt z ogromnym oknem kolankowym, które obejmuje jednocześnie ścianę i połać dachu. Przeszklenia dachowe wykonano w systemie fasad aluminiowo-szklanych, z indywidualnie projektowanymi detalami i odwodnieniem. Rozwiązanie, które wymagało precyzyjnej współpracy z konstruktorem i ekipą montażową.",
      filters: [
        "Przeszklenia w dachach",
        "Fasady szklane",
        "Okna przesuwne",
        "Okna wielkoformatowe",
        "Niewidoczne skrzydła",
      ],
    },
  ],
  management: {
    tag: "Zarząd",
    quote:
      'Gdy chcemy opisać jakąś rzecz, która ujęła nas czymś szczególnym, a nie potrafimy znaleźć adekwatnych epitetów, mówimy, że ma to "coś". Coś szczególnego, zachwycającego, coś nie do końca sprecyzowanego i uchwytnego. Taki pierwiastek magii i wyjątkowości, który odróżnia rzecz niezwykłą, od zwyczajnej.\n\nTo "coś" staramy się dawać jako firma. Zarówno w zakresie rozwiązań, jakie tworzymy, jak i przebiegu współpracy. Budujemy relacje z klientami w taki sam sposób, w jaki sami chcielibyśmy być traktowani, a zarządzając marką NOVOBUDOWA i podejmując decyzje, które mogą mieć wpływ na jej odbiór, staramy się zawsze o tym pamiętać.',
    image: "/media/management.webp",
    people: [
      {
        name: "Bartosz Michalski",
        href: "https://www.linkedin.com/",
      },
      {
        name: "Bartłomiej Bogacz",
        href: "https://www.linkedin.com/",
      },
    ],
  },
  testimonials: [
    {
      author: "Edyta Strzebońska",
      quote:
        "Jesteśmy pod wielkim wrażeniem współpracy z firmą Novobudowa i polecamy ją każdemu, kto właśnie stoi przed wyborem stolarki okiennej dla swojego domu. Pełen profesjonalizm w czasie doradztwa ze strony Pana Tomasza pomógł nam w wyborze najlepszych rozwiązań dla naszego domu, a także zwrócił uwagę na rzeczy, o których nie mieliśmy pojęcia decydując się na wielkogabarytowe przeszklenia. Po zakończonym etapie montażu wiemy, że Novobudowa to sztab specjalistów, którzy traktują swoją pracę i kontakt z klientem bardzo poważnie.",
      google: "https://maps.app.goo.gl/vajC5DqbBVDphKfy9",
      project: "Dom Wiejski",
      projectSlug: "dom-wiejski",
      solutions: [
        "Okna przesuwne",
        "Niewidoczne skrzydła",
        "Okna wielkoformatowe",
        "Osłony przeciwsłoneczne",
      ],
      image: "/media/opinion.jpg",
    },
    {
      author: "Maciej Steinbock",
      quote:
        "Serdecznie polecam kontakt, zakupy i montaż okien w Firmie Novobudowa! Od pierwszego kontaktu - przedstawienie oferty ( Pan Tomasz ), poprzez doskonałe pomiary i szczegółowe ustalenia ( Pan Bartłomiej ), na montażu kończąc ( Pan Darek ). Każdy z tych etapów realizacji zamówienia cechował bardzo wysoki profesjonalizm, z dbałością o wszystkie szczegóły i detale oraz fantastyczna jakość wykonania wraz z technologią ciepłego montażu ( wykonany perfekcyjnie ).",
      google: "https://maps.app.goo.gl/JFP5T43Xh9d1nZjTA",
      project: "Fasada podwieszana",
      projectSlug: "fasada-podwieszana",
      solutions: ["Niewidoczne skrzydła"],
      image: "/media/project-mat.webp",
    },
    {
      author: "Paweł Gibek",
      quote:
        "Polecam bardzo gorąco firme.Pełen profesjonalizm, począwszy od kontaktu tel., mailowego, pomiarów na budowie, aż do montażu okien.Solidne i starannie wykonnane okna.Wszystko zgodne z parametrami i wymiarami. Wykorzystanie produktów zgodnych z przedstawiona ofertą.Jeszcze raz polecam serdecznie, jeśli cenisz sobie profesjonalizm to właśnie ta firma jest dla Ciebie.",
      google: "https://maps.app.goo.gl/2m4GFT7CNHSUHZsn7",
      project: "Domofamilok",
      projectSlug: "domofamilok",
      solutions: ["Okna przesuwne", "Witryny bezsłupowe"],
      image: "/media/project-phili.webp",
    },
    {
      author: "Wojciech Trzewiczek",
      quote:
        "Jedna z najbardziej profesjonalnych ekip. Od samego początku jasne i profesjonalne spojrzenie na indywidualne nasze zapotrzebowania, poświęcony czas i fachowa obsługa Pana Tomasza. Kolejny etap to świetnie wykonane pomiary z dbałością o każdy detal w domu (wysokość zabudowy, schody, taras itd). Ostatni etap to PROFESJONALNY MONTAŻ ekipy Pana Darka. 10 na 10. Ekstraklasa wśród montaży okien.",
      google: "https://maps.app.goo.gl/MddjGrcopwNomBU7A",
      project: "Dom z dużymi oknami skośnymi",
      projectSlug: "dom-z-duzymi-oknami-skosnymi",
      solutions: ["Okna przesuwne", "Okna wielkoformatowe"],
      image: "/media/project-ls.webp",
    },
    {
      author: "Maja Bielska",
      quote:
        "Bardzo polecam! Pan Tomasz Grabka, z którym ustalaliśmy wszystkie szczegóły i wycenę okien - świetnie doradził, poświęcił mnóstwo czasu na wytłumaczenie wszystkich aspektów wyboru, montażu i używania okien, doradził najlepsze rozwiązania. Pan Bartłomiej Bogacz - poświęcił mnóstwo czasu na zaspokojenie mojej dociekliwości w zakresie technicznym okien i drzwi, zorganizował przyspieszenie procesu montażu o prawie 10 dni! Jesteśmy zachwyceni współpracą z firmą Novobudowa - profesjonalizm, dbałość o klienta, doradztwo i szczere intencje.",
      google: "https://maps.app.goo.gl/qkFEtZ6DCYBHciVZ7",
      project: "Nietypowe okna trapezowe",
      projectSlug: "nietypowe-okna-trapezowe",
      solutions: ["Okna przesuwne", "Niewidoczne skrzydła"],
      image: "/media/project-ser.webp",
    },
    {
      author: "Daria Żukowska",
      quote:
        "Od samego początku bardzo jasna i zrozumiała wycena, jak dla mnie, która była całkowicie laikiem. Od początku pełen profesjonalizm, odpowiadanie na pytania, klient do końca jest obsługiwany z życzliwością i szacunkiem. Super ekipa montazystow. Każda złotówka wydana z lekkością, życzę sobie więcej takich firm. Dziękuję ❤️💐…",
      google: "https://maps.app.goo.gl/rhNzazBPtbBPTmvX9",
      project: "Ogromne okno kolankowe",
      projectSlug: "ogromne-okno-kolankowe",
      solutions: ["Fasady szklane", "Okna wielkoformatowe", "Okna przesuwne"],
      image: "/media/project-mat.webp",
    },
    {
      author: "Zbigniew Piotrowski",
      quote:
        "Firma NOVOBUDOWA zamontowała u mnie okna, drzwi i rolety. Montaż był szczelny (membrany płynne Soudal w systemie SWS) oraz ciepły (drzwi i okna zamontowane w warstwie ocieplenia w systemie Ciepłej Belki Montażowej firmy Marbet Bausystem). Szczerze polecam tą firmę. Bije profesjonalizmem od pierwszych telefonów, poprzez dogadanie oferty a na koniec podczas samego montażu. Gorąco polecam oraz pozdrawiam obu szefów i ekipę montażową :)",
      google: "https://maps.app.goo.gl/wJ5NroHEtzVhi6zh7",
      project: "Dom z widokiem na Kraków",
      projectSlug: "dom-z-widokiem-na-krakow",
      solutions: ["Niewidoczne skrzydła"],
      image: "/media/project-ls.webp",
    },
    {
      author: "Kamil Czarnocki",
      quote:
        "Firma Novobudowa zamontowała w moim domu jednorodzinnym komplet okien i żaluzji fasadowych i jestem bardzo zadowolony. Od samego początku współpraca z Panem Marcinem z działu sprzedaży była na najwyższym poziomie. Przede wszystkim bardzo konkretna i dzięki temu zdecydowałem się na firmę Novobudowa, choć była jedną z najdroższych alternatyw. Już wstępna wycena mocno różni się od tego co oferuje konkurencja - omawiane są wszystkie szczegóły i ewentualne problemy na które nikt nie zwrócił mi uwagi na wcześniejszych etapach.",
      google: "https://maps.app.goo.gl/XkeDMiDxD7RBN5Ru7",
      project: "Dom z płaskim dachem",
      projectSlug: "dom-z-plaskim-dachem",
      solutions: [
        "Okna przesuwne",
        "Niewidoczne skrzydła",
        "Okna wielkoformatowe",
      ],
      image: "/media/project-phili.webp",
    },
    {
      author: "Ilona Kamińska",
      quote:
        "Współpraca z Novobudowa to najwyższa półka profesjonalizmu, zadbania o klienta , rzetelne doradztwo , a co za tym idzie optymalizacja . To moja 3 budowa w życiu , wiec mam już doświadczenie i wiedzę , trochę informacji na temat okien i montażu zgromadziłam , tzn wiem czego chcę ))) To były godziny poświęcone na zebranie wszystkich informacji , skrojenie oferty dokładnie pod moje potrzeby i budżet. Bardzo szybki czas produkcji i montażu . Same okna : rewelacja , dopracowany każdy szczegół.",
      google: "https://maps.app.goo.gl/ziNgARKgnaMSAtLR8",
      project: "Panoramiczne okna przesuwne",
      projectSlug: "panoramiczne-okna-przesuwne",
      solutions: ["Okna przesuwne", "Okna wielkoformatowe"],
      image: "/media/project-ser.webp",
    },
  ],
  footer: {
    header: "Niemożliwe okna\n\nw najlepszy możliwy\n\nsposób",
    bottomText:
      "Gotowy na nowe widoki?\n\nNapisz do nas. Znajdziemy rozwiązanie.",
    email: "kontakt@novobudowa.pl",
    sitemapHeader: "MAPA STRONY",
    sitemapLinks: [
      {
        label: "O firmie",
        href: "/o-firmie",
      },
      {
        label: "Jak pracujemy",
        href: "/jak-pracujemy",
      },
      {
        label: "Strefa architekta",
        href: "/strefa-architekta",
      },
      {
        label: "Kontakt",
        href: "/kontakt",
      },
      {
        label: "Realizacje",
        href: "/realizacje",
      },
      {
        label: "polityka cookies",
        href: "/polityka-cookies",
      },
    ],
    contactHeader: "KONTAKT",
    contactText: "+48 12 307 65 62\n\n+48 731 25 65 62",
    companyHeader: "FIRMA",
    companyText:
      "NOVOBUDOWA Sp. z o.o.\n\nul. Zaborska 1,\n\n31-354 Kraków\n\nNIP: 513 023 28 46",
    solutionsHeader: "ROZWIĄZANIA",
    solutionsLinks: [
      {
        label: "Okna przesuwne",
        href: "/rozwiazania/okna-przesuwne",
      },
      {
        label: "Niewidoczne skrzydła",
        href: "/rozwiazania/niewidoczne-skrzydla",
      },
      {
        label: "Okna wielkoformatowe",
        href: "/rozwiazania/okna-wielkoformatowe",
      },
      {
        label: "Okna cienkoramowe",
        href: "/rozwiazania/okna-cienkoramowe",
      },
      {
        label: "Fasady szklane",
        href: "/rozwiazania/fasady-szklane",
      },
      {
        label: "Witryny bezsłupowe",
        href: "/rozwiazania/witryny-bezslupowe",
      },
      {
        label: "Ogrody zimowe",
        href: "/rozwiazania/ogrody-zimowe",
      },
      {
        label: "Przeszklenia w dachach",
        href: "/rozwiazania/przeszklenia-w-dachach",
      },
      {
        label: "Osłony przeciwsłoneczne",
        href: "/rozwiazania/oslony-przeciwsloneczne",
      },
    ],
    buttonText: "skonsultuj projekt",
    findUs: "znajdź nas: ",
    designedAndDeveloped: "designed & developed by PLEO",
    buttonLink: "/kontakt",
  },
  cookies: {
    header: "Polityka Cookies",
    description:
      "W tym serwisie wykorzystujemy pliki cookies. Korzystając ze strony wyrażasz zgodę na wykorzystywanie plików cookies",
    configButton: "Konfiguruj",
    acceptAllButton: "Zaakceptuj wszystkie",
    acceptSelectedButton: "Zapisz wybrane",
  },
};
