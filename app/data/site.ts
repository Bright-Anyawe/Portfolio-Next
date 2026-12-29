/** Every fact shown on the site lives here. Pages only read from this file and from work.ts / services.ts. */

export const SITE_URL = "https://anyawe-optimize.vercel.app";

export const contact = {
  email: "anyawe.work@gmail.com",
  phoneDisplay: "059 417 2522",
  phoneInternational: "+233594172522",
  whatsapp: "https://wa.me/233594172522",
  github: "https://github.com/Bright-Anyawe",
  linkedin: "https://www.linkedin.com/in/bright-anyawe-772b46324/",
  x: "https://x.com/BAnyawe78129",
  medium: "https://medium.com/@brightanyawe5",
  resume: "/Resume.pdf",
} as const;

export const nav = [
  { href: "/projects", label: "Work" },
  { href: "/security", label: "Security" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const moreNav = [
  { href: "/engineering-notes", label: "Engineering notes" },
  { href: "/blog", label: "Blog" },
  { href: "/locations/tema", label: "Developer in Tema" },
  { href: "/locations/golf-city", label: "Developer in Golf City" },
] as const;

export const experience = [
  {
    company: "Benbax Ventures",
    role: "CTO and IT Manager",
    years: "2026 to present",
    url: "https://www.benbaxco.com/",
    points: [
      "Build Benbax Go, a ride-hailing and delivery platform: customer app, driver and rider app, operations dashboard and API.",
      "Took the driver app to Google Play and hardened sign-in, payments and access control across the platform.",
      "Designed and built the company website, and run its IT.",
    ],
  },
  {
    company: "Optisware",
    role: "Founder and developer",
    years: "2025 to present",
    url: "https://www.optisware.com/",
    points: [
      "Build and run GeoAttend, a geofenced staff attendance product for schools and institutions.",
      "Deliver websites, web apps and internal systems for schools, shops, a lodge and a training centre.",
      "Teach the AI-Powered Full-Stack Developer course.",
    ],
  },
  {
    company: "Hedge Resource Centre (HRC)",
    role: "Web and portal developer",
    years: "2025 to present",
    url: "https://www.hrcghana.com",
    points: [
      "Built and maintain the HRC website, with bookings and enquiries feeding its CRM, resource downloads, a newsletter and a blog.",
      "Built the HRC Portal for its managers, consultants and clients: projects, task sheets, documents, invoices and Paystack payments.",
      "Keep the three groups apart with role checks on the server, and record staff actions in an audit log.",
    ],
  },
  {
    company: "Universal Phoenix Group (UPG)",
    role: "Frontend developer intern",
    years: "March to May 2024",
    url: "https://inde-book.vercel.app/",
    points: [
      "Built an AI chatbot and a responsive carousel for the IndE-Book site.",
      "Rebuilt the notification component and a roadmap that updates in real time.",
    ],
  },
  {
    company: "Yottanet Technologies",
    role: "Freelance frontend developer",
    years: "June to October 2023",
    url: "",
    points: [
      "Turned Figma designs into responsive React and Tailwind interfaces for clients.",
      "Connected third-party APIs and managed application state.",
    ],
  },
] as const;

export const education = [
  {
    title: "Google Cybersecurity Professional Certificate",
    place: "Coursera",
    years: "Completed November 2026",
    detail: "Nine courses: networks, Linux and SQL, threats and vulnerabilities, detection and response, SIEM tools, intrusion detection, and Python for security tasks.",
    url: "https://coursera.org/verify/professional-cert/54E9ZIUGP5T0",
  },
  {
    title: "Full-stack web development",
    place: "The Odin Project",
    years: "2023 to present",
    detail: "JavaScript, React, Next.js, testing and state management, learned by building.",
    url: "",
  },
  {
    title: "Information technology",
    place: "Senior high school",
    years: "2021 to 2023",
    detail: "Networks, security, databases, algorithms and data structures.",
    url: "",
  },
] as const;

/** Controls that exist in shipped code. Do not add one here unless it is in the product. */
export const securityControls = [
  {
    title: "Sign-in and sessions",
    product: "Benbax Go",
    body: "Google sign-in accepts only tokens issued to our own apps. Refresh tokens rotate and are checked against a live session, so signing out or resetting a password ends every stolen session. Reset codes are hashed and expire after five wrong guesses.",
  },
  {
    title: "Keeping customers apart",
    product: "GeoAttend",
    body: "Each school's records are isolated with PostgreSQL row-level security. A bug in one query cannot show one institution another's staff.",
  },
  {
    title: "Money that adds up",
    product: "Benbax Go and SchoolPay",
    body: "Wallet top-ups and withdrawals run under row locks, so two requests cannot spend the same balance. Payment calls carry idempotency keys, and reversals are recorded, never deleted.",
  },
  {
    title: "Being where you say you are",
    product: "GeoAttend",
    body: "The server measures the distance to the workplace itself and refuses a sign-in outside the radius. A photo at sign-in ties the phone to the person, and photos are deleted after 90 days.",
  },
  {
    title: "Who may do what",
    product: "Benbax Go and HRC Portal",
    body: "Roles are checked on the server for every request. Drivers can act only on trips they hold, clients see only their own projects, and staff decisions land in an audit log.",
  },
] as const;

export const securitySkills = [
  {
    title: "Application security",
    items: ["Authentication and session design", "Role-based access control", "Reviewing my own APIs for holes", "Input validation with Zod", "Rate limiting and security headers", "Secrets management"],
  },
  {
    title: "Data and privacy",
    items: ["PostgreSQL row-level security", "Password hashing with bcrypt", "Signed and rotating tokens", "Audit logs", "Data minimisation and retention"],
  },
  {
    title: "Analyst foundations",
    items: ["Network security basics", "Linux command line", "SQL for investigations", "Threats and vulnerabilities, including DDoS", "Detection and incident response", "SIEM and intrusion detection tools", "Python for security tasks", "Multi-factor authentication"],
  },
] as const;

export const stack = [
  { title: "Interfaces", items: "React, Next.js, TypeScript, Tailwind CSS, Vite, Framer Motion, Figma" },
  { title: "Mobile", items: "React Native, Expo, NativeWind, offline sync, push notifications" },
  { title: "Servers", items: "Node.js, Express, Socket.IO, REST APIs, Paystack" },
  { title: "Data", items: "PostgreSQL, Prisma, Neon, Supabase, Redis, Firebase" },
  { title: "Delivery", items: "Git, GitHub Actions, Docker, Vercel, Google Play" },
] as const;
