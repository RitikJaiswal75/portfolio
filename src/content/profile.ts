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
    "My route into frontend was not a straight line. I studied computer and communication engineering in Bengaluru, spent a year as a SOC analyst at TCS chasing security alerts, then moved to building web products: login, profiles and analytics at JioHotstar, and now risk and analytics platforms at Moody’s.",
    "Outside work I build things I want to use myself, like a medicine tracker and a local file transfer tool, and I sometimes speak at community events.",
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

export const travel = {
  intro: "Travel is the hobby that gets me furthest from a screen. Those are real mountains. Hover or tap a pin to find out where.",
  // heat sizes the glow: 1 is a visit, 2 is somewhere I lived. Spots too close to tell apart share one entry.
  // dx and up place the pin head relative to its spot, fanned out so neighbouring places stay easy to tap.
  places: [
    { name: "Pahalgam, Baltal, Amarnath", lon: 75.41, lat: 34.18, heat: 1.6, color: "#E4572E", dx: 46, up: 65 },
    { name: "Vaishno Devi", lon: 74.95, lat: 33.03, heat: 1, color: "#7B4FD6", dx: -56, up: 52 },
    { name: "Delhi, Noida, Gurugram", lon: 77.15, lat: 28.54, heat: 1.3, color: "#4338CA", dx: 0, up: 54 },
    { name: "Gorakhpur", lon: 83.37, lat: 26.76, heat: 1, color: "#0F766E", dx: 25, up: 80 },
    { name: "Ayodhya", lon: 82.2, lat: 26.8, heat: 1, color: "#F59E0B", dx: -22, up: 89 },
    { name: "Banaras", lon: 82.99, lat: 25.32, heat: 1, color: "#9D2BC4", dx: 68, up: 44 },
    { name: "Mangarh", lon: 81.42, lat: 25.75, heat: 1, color: "#65A30D", dx: -38, up: 73 },
    { name: "Chitrakoot", lon: 80.87, lat: 25.18, heat: 1, color: "#0EA5E9", dx: -60, up: 39 },
    { name: "Maihar", lon: 80.76, lat: 24.26, heat: 1, color: "#92400E", dx: -52, up: -2 },
    { name: "Prayagraj, home", lon: 81.85, lat: 25.44, heat: 2, color: "#E11D48", dx: 21, up: 71 },
    { name: "Meghalaya", lon: 91.37, lat: 25.47, heat: 1, color: "#1E9E58", dx: 0, up: 52 },
    { name: "Mumbai", lon: 72.88, lat: 19.08, heat: 1, color: "#D6246E", dx: -60, up: 52 },
    { name: "Pune", lon: 73.86, lat: 18.52, heat: 1, color: "#0B93B5", dx: 44, up: 52 },
    { name: "Hyderabad", lon: 78.49, lat: 17.39, heat: 1, color: "#14B8A6", dx: 12, up: 52 },
    { name: "Hampi", lon: 76.46, lat: 15.34, heat: 1, color: "#C2410C", dx: -55, up: 19 },
    { name: "Bellary, lived here", lon: 76.92, lat: 15.14, heat: 2, color: "#DB2777", dx: 78, up: 26 },
    { name: "Bengaluru, study and work", lon: 77.59, lat: 12.97, heat: 2, color: "#E58E00", dx: 0, up: 74 },
    { name: "Rameshwaram", lon: 79.31, lat: 9.29, heat: 1, color: "#2F62E0", dx: 42, up: 52 },
  ],
} as const;
