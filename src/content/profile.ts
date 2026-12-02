/** All copy and facts for the site and the résumé PDF live here. */
export const profile = {
  name: "Ritik Jaiswal",
  role: "Senior Software Engineer",
  company: "Moody’s Analytics",
  location: "Prayagraj, India",
  email: "ritikjaiswalse@gmail.com",
  url: "https://ritik.cc",
  headline: "I build frontend systems that hold up in production.",
  summary:
    "I work mainly in React, Vue and TypeScript, taking features from product requirements to reliable releases.",
  about: [
    "I own frontend delivery end to end: turning product requirements into interfaces that scale, integrating APIs, and working with product and QA to ship reliable releases. I work mostly in React, Vue and TypeScript, and go further down the stack when the problem needs it.",
    "Away from the keyboard I like long walks, good conversations with new people, and nature photography.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/RitikJaiswal75" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ritikjaiswal75/" },
    { label: "X", href: "https://x.com/RitikJaiswal75" },
    { label: "YouTube", href: "https://www.youtube.com/@ritikjaiswal75/" },
    { label: "Instagram", href: "https://www.instagram.com/_ritikj1/" },
  ],
} as const;

export const highlights = [
  { value: "75+", label: "tickets closed at Moody’s, including 4 major feature stories and 11 high-priority bugs" },
  { value: "135k+", label: "user profiles created through a multi-profile flow at JioHotstar" },
  { value: "900+", label: "security incidents resolved as a SOC analyst at TCS" },
] as const;

export const experience = [
  {
    org: "Moody’s Analytics",
    title: "Senior Software Engineer",
    period: "Nov 2026 – present · Noida",
    current: true,
    points: [
      "Building production UI platforms for B2B risk and analytics products that help insurers make data-backed decisions.",
      "Owning frontend delivery end to end, from product requirements through API integration to release.",
    ],
  },
  {
    org: "Moody’s Analytics (RMS)",
    title: "Software Engineer, Frontend",
    period: "Oct 2024 – Nov 2026 · Noida",
    points: [
      "Created a Workflow Builder that brings analysis generation and template creation into one place.",
      "Integrated the Pricing module and shipped across both React and Vue codebases.",
      "Contributed theme support to the shared component library.",
      "Led the Playwright rollout and onboarded QA contributors to it.",
    ],
  },
  {
    org: "JioHotstar (Viacom18)",
    title: "SDE 1, Frontend Web and PWA",
    period: "Nov 2023 – Oct 2024 · Bengaluru",
    points: [
      "Built the multi-profile flow and upgraded web login with API retries and feature flags.",
      "Cut analytics event loss from 40% to 2% while integrating the in-house SDK.",
      "Built device management for web, Android and iOS, shipped as a web view and npm package.",
      "Built the stream validator frontend and internal developer tools.",
    ],
  },
  {
    org: "Tata Consultancy Services",
    title: "Assistant System Engineer, SOC Analyst",
    period: "Sep 2022 – Oct 2023 · Bengaluru",
    points: [
      "Resolved 900+ security incidents.",
      "Handled Splunk alert monitoring, ACL checks, threat analysis and vulnerability assessments.",
    ],
  },
] as const;

export const projects = [
  {
    name: "Health OS",
    kind: "Android app",
    description: "A local-first medicine and supplement tracker. Full-screen alarms fire even when the app is closed, stock counts down as you take doses, and there is no account or cloud sync.",
    detail: "The India medicine search runs on a Cloudflare Worker with D1.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Cloudflare Workers"],
    links: [
      { label: "Visit Health OS", href: "https://healthos.ritik.cc" },
      { label: "Health OS source", href: "https://github.com/RitikJaiswal75/health-os" },
    ],
  },
  {
    name: "Kabootar",
    kind: "File transfer",
    description: "Send files from a phone to a PC, or between PCs, without installing anything on the sending device.",
    detail: "Runs over your local network.",
    stack: ["Go", "React", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "Visit Kabootar", href: "https://kabootar.ritik.cc" },
      { label: "Kabootar source", href: "https://github.com/RitikJaiswal75/kabootar" },
    ],
  },
] as const;

export const skills = [
  { id: "frontend", label: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue", "React Native", "Redux", "HTML", "CSS and Sass", "Tailwind CSS", "Vite"] },
  { id: "quality", label: "Quality", items: ["Playwright", "Jest", "Mocha", "WCAG accessibility", "Performance optimisation", "Responsive design"] },
  { id: "backend", label: "Backend and tools", items: ["Node.js", "Go", "Python", "REST APIs", "Cloudflare Workers", "Git", "Agile delivery"] },
] as const;

export const recognition = [
  { title: "Kudos award", text: "For designing and building the whole frontend of the stream validator, used internally to validate media across platforms." },
  { title: "IPL game marshal", text: "Recognised for coordinating smooth streaming across multiple IPL matches." },
  { title: "Community speaker", text: "Spoke at an open community event hosted by Team Shiksha, and at Razorpay on navigator.sendBeacon." },
] as const;

export const education = {
  school: "Presidency University, Bengaluru",
  degree: "B.Tech in Computer and Communication Engineering",
  period: "2018 – 2022",
  gpa: "9.15",
} as const;

export const certifications = [
  "IT Security: Defense against the digital dark arts (Google, 2021)",
  "Introduction to Cybersecurity Tools & Cyber Attacks (IBM, 2021)",
  "Introduction to Cybersecurity (Cisco, 2021)",
  "Cyber Threats and Attack Vectors (University of Colorado, 2020)",
  "Python for Everybody specialisation (Coursera, 2020)",
  "Linux: Overview and Installation (LinkedIn Learning, 2022)",
] as const;
