// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for personal details.
// Header, hero, footer, contact, <head> metadata and storage keys
// all read from here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Live domain. Drives canonical, og:url, sitemap.xml and robots.txt.
  websiteUrl: "https://rajanworks.online",
  // Paste the content value of Google Search Console's HTML tag here to verify the site.
  googleSiteVerification: "",
  // Words people may search for; used in the meta keywords and structured data.
  keywords: [
    "Rajan Mandal",
    "Rajan Mandal software engineer",
    "Rajan Mandal portfolio",
    "Rajan works",
    "rajanworks",
    "full stack developer Delhi",
    "MERN stack developer",
    "React developer",
    "Node.js developer",
    "SaaS developer",
    "freelance web developer India",
  ],

  identity: {
    fullName: "Rajan Mandal",
    firstName: "Rajan",
    lastName: "Mandal",
    profession: "Software Engineer",
    roleLine2: "SaaS platforms / Management systems / Ecommerce",
    location: "Delhi, India",
    // Shown at the top left of the hero. Set to "" to hide.
    availability: "Software Engineer @ Innobles Technology Pvt Ltd",
    // Freelance line at the top right of the hero. Set to "" to hide.
    freelance: "Available for new projects",
    // Short line beside the hero stats. Set to "" to hide.
    motto: "Clean code, real products",
    // Hero headline: the lead text, then the accented part.
    headline: { lead: "Trust me, I am a", accent: "software engineer" },
    intro:
      "I build full stack products end to end: SaaS platforms, management systems and ecommerce, from the database and APIs to fast, polished React interfaces.",
    about: [
      "I’m Rajan Mandal, a Software Engineer at Innobles Technology Pvt Ltd in Delhi, where I’ve been building production software since August 2026. I hold a B.Tech in Computer Science & Engineering from Budge Budge Institute of Technology, Kolkata.",
      "My work spans the full stack: Node.js and Express APIs on MongoDB or PostgreSQL, and React interfaces that stay fast as they grow. Before Innobles I interned as a MERN developer at CodSoft, and I still practise data structures and algorithms in C++ to keep my problem solving sharp.",
    ],
    hobbies: ["Chess", "Gym", "Cricket", "Music"],
    portrait: {
      src: "/assets/portrait-cutout-1000.webp",
      srcSet: "/assets/portrait-cutout-560.webp 560w, /assets/portrait-cutout-1000.webp 1000w",
      width: 1000,
      height: 1000,
      alt: "Portrait of Rajan Mandal in a navy suit and glasses",
    },
    resume: "/rajan_resume_ats_144.pdf",
  },

  contact: {
    email: "rk4009023@gmail.com",
    // Phone / WhatsApp intentionally empty: not shown publicly.
    phone: "",
    whatsapp: "",
    linkedin: "https://www.linkedin.com/in/rajan-mandal-64b426294",
    github: "https://github.com/RajanKumar5665",
    upwork: "https://www.upwork.com/freelancers/~016f1350728ecab9a1",
    // Add your Fiverr profile URL here to link it.
    fiverr: "",
  },

  // Words in the scrolling ticker under the hero.
  marquee: ["React", "Node.js", "Express", "PostgreSQL", "MongoDB", "SaaS platforms", "REST APIs", "Socket.io", "Docker", "System design"],

  // Figures from Rajan's own résumé. Remove any you no longer want shown.
  metrics: [
    { value: "600+", label: "DSA problems solved" },
    { value: "5+", label: "Full stack apps deployed" },
    { value: "OCI", label: "Oracle Cloud certified" },
  ],

  preferences: {
    showEducation: true,
    showExperience: true,
    showContactForm: true,
    showDownloadResume: true,
  },
};

