export type Project = {
  slug: string;
  title: string;
  kind: "product" | "website" | "earlier";
  summary: string;
  stack: string;
  live?: string;
  code?: string;
  image?: { src: string; width: number; height: number; alt: string };
};

const shot = (name: string, height: number, alt: string) => ({ src: `/work/${name}.webp`, width: 1440, height, alt });

export const projects: Project[] = [
  {
    slug: "benbax-go",
    title: "Benbax Go",
    kind: "product",
    summary: "Ride-hailing and delivery for Ghana: a customer app, a driver and rider app, a live operations dashboard and the API behind them.",
    stack: "React Native, Expo, Node.js, PostgreSQL, Prisma, Socket.IO",
    live: "https://play.google.com/store/apps/details?id=com.benbax.driver",
    image: { src: "/work/benbax-go-tablet.webp", width: 1080, height: 608, alt: "Benbax Go Driver on a tablet, with the trip queue beside a map of Accra" },
  },
  {
    slug: "geoattend",
    title: "GeoAttend",
    kind: "product",
    summary: "Staff attendance that checks the phone is at the workplace. GPS, QR and photo sign-in, leave requests, payroll hours and manager reports.",
    stack: "React Native, React, Express, PostgreSQL",
    live: "https://www.optisware.com/download",
    image: { src: "/work/geoattend-home.webp", width: 532, height: 1170, alt: "GeoAttend staff app showing the phone is within the geofence" },
  },
  {
    slug: "hrc-portal",
    title: "HRC Portal",
    kind: "product",
    summary: "A portal for a consulting centre's managers, consultants and clients, with strict separation between the three and a full audit log.",
    stack: "Next.js, Prisma, PostgreSQL",
    live: "https://hrc-portal-six.vercel.app",
    code: "https://github.com/Bright-Anyawe/hrc-portal",
  },
  {
    slug: "schoolpay",
    title: "SchoolPay",
    kind: "product",
    summary: "School fees for Manye Foundation School: termly fees, part payments, numbered receipts and collection reports.",
    stack: "Next.js, Prisma, Supabase PostgreSQL",
  },
  {
    slug: "spendwise",
    title: "SpendWise Auto",
    kind: "product",
    summary: "An installable expense tracker that logs spending offline, syncs later and warns before a budget runs out.",
    stack: "Next.js, Neon Postgres, Neon Auth",
    live: "https://spendwiseauto.vercel.app",
    code: "https://github.com/Bright-Anyawe/SpendWise",
  },
  {
    slug: "bk-numbers",
    title: "B-K Numbers",
    kind: "product",
    summary: "Virtual phone numbers with accounts, a wallet, orders and an admin dashboard.",
    stack: "Next.js, PostgreSQL, Prisma, Neon",
    live: "https://b-k-numbers.vercel.app/",
  },
  {
    slug: "quizguard",
    title: "QuizGuard Pro",
    kind: "product",
    summary: "Create quizzes, share them and take them online.",
    stack: "Next.js, PostgreSQL, Prisma, Neon",
    live: "https://quizguard-pro.vercel.app/",
    code: "https://github.com/Bright-Anyawe/QuizGuard-Pro",
  },
  {
    slug: "dot-anne",
    title: "Dot Anne Home Lodge",
    kind: "website",
    summary: "A lodge in Golf Estate, Tema. The site turns Google searches into calls and WhatsApp bookings.",
    stack: "Next.js, Tailwind CSS",
    live: "https://www.dotannehomes.com",
    image: shot("dot-anne-home-lodge", 2660, "Dot Anne Home Lodge website, with the lodge at dusk"),
  },
  {
    slug: "waterkings",
    title: "WaterKingsTech",
    kind: "website",
    summary: "A phone and laptop shop in Accra. Search, filters, swaps and repairs, with every buy button opening WhatsApp.",
    stack: "Next.js, React, TypeScript",
    live: "https://www.waterkingstech.com",
    image: shot("water-kings-tech", 2620, "WaterKingsTech shop website, with search and product listings"),
  },
  {
    slug: "golden-treasures",
    title: "Golden Treasures School",
    kind: "website",
    summary: "An international school in Community 1, Tema, with admissions, news and an editor the staff can use.",
    stack: "Next.js, Tailwind CSS, Decap CMS",
    live: "https://gtis-bay.vercel.app",
    image: shot("golden-treasures", 810, "Golden Treasures International School website, with pupils waving"),
  },
  {
    slug: "hrc",
    title: "Hedge Resource Centre",
    kind: "website",
    summary: "The corporate site of a Tema training and consulting centre, with bookings and enquiries feeding its CRM.",
    stack: "Next.js, HubSpot, Resend",
    live: "https://www.hrcghana.com",
    image: shot("hrc-home", 2080, "Hedge Resource Centre website home page, with its mission, vision and core values"),
  },
  {
    slug: "gerald",
    title: "Gerald Photo & Video",
    kind: "website",
    summary: "A wedding and quinceañera photography studio, with galleries, films and availability requests.",
    stack: "Next.js, Tailwind CSS",
    live: "https://www.geraldphotovideo.com",
    image: shot("gerald-photo-video", 1700, "Gerald Photo and Video website, with wedding galleries"),
  },
  {
    slug: "johnab",
    title: "JohnAB Technologies",
    kind: "website",
    summary: "A digital and AI services company, with its services, portfolio and bookings.",
    stack: "Next.js, Tailwind CSS",
    live: "https://www.johnabtechnologieslimited.com",
    image: shot("johnab-technologies", 1880, "JohnAB Technologies website in black and gold"),
  },
  {
    slug: "debate",
    title: "Debate Innovation",
    kind: "website",
    summary: "A Ghanaian youth debate and leadership non-profit.",
    stack: "Next.js, Framer Motion",
    live: "https://debate-innovation.vercel.app",
    code: "https://github.com/Bright-Anyawe/debate-innovation",
    image: shot("debate-innovation", 2300, "Debate Innovation website, with students at a debate"),
  },
  {
    slug: "benbax-web",
    title: "Benbax Ventures",
    kind: "website",
    summary: "The company site for a group working in software, recruitment, restaurants and transport.",
    stack: "Next.js, TypeScript",
    live: "https://www.benbaxco.com/",
    image: shot("benbax", 2000, "Benbax company website in green"),
  },
  {
    slug: "optisware-web",
    title: "Optisware",
    kind: "website",
    summary: "My own company's site, with a project planner and an assistant that answers without an API key.",
    stack: "Next.js, GSAP, TypeScript",
    live: "https://www.optisware.com",
    image: shot("optisware", 810, "Optisware website, headed Software, made in Tema"),
  },
  { slug: "rising-soul", title: "Rising Soul School", kind: "earlier", summary: "School site with clear routes to admissions, staff and contact.", stack: "Next.js, Tailwind CSS", live: "https://rising-soul.vercel.app/" },
  { slug: "golf-estate", title: "Golf Estate Assembly", kind: "earlier", summary: "Church of Pentecost assembly site with content management.", stack: "React, Next.js", live: "https://golf-estate-assembly.vercel.app/", code: "https://github.com/Bright-Anyawe/faith-hub-manager" },
  { slug: "devato", title: "Devato Computing Institute", kind: "earlier", summary: "Browse and enrol in computing courses.", stack: "Next.js", live: "https://devato-computing-training-institue.vercel.app/", code: "https://github.com/Bright-Anyawe/Devato-Computing-Training-Institute" },
  { slug: "ehr", title: "Clinic health records", kind: "earlier", summary: "A light patient record system for a clinic.", stack: "Next.js", live: "https://akorabo-l-6kmyiauh6-bright-anyawes-projects.vercel.app/", code: "https://github.com/Bright-Anyawe/Akorabo-L.EHR" },
  { slug: "inde-book", title: "IndE-Book", kind: "earlier", summary: "E-book site from my UPG internship, with an AI chatbot.", stack: "React, Next.js", live: "https://inde-book.vercel.app/" },
  { slug: "store", title: "Tech Spark store", kind: "earlier", summary: "A shop with product pages, cart and sign-in.", stack: "React", live: "https://tech-spark-phi.vercel.app/", code: "https://github.com/Bright-Anyawe/trendy-cart-spark" },
  { slug: "phinance", title: "Phinance", kind: "earlier", summary: "A Figma design built in HTML and CSS for a Yottanet client.", stack: "HTML, CSS", live: "https://phinance-management-app.netlify.app/", code: "https://github.com/Bright-Anyawe/Figma_design" },
];

export const countOf = (kind: Project["kind"]) => projects.filter((p) => p.kind === kind).length;

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
