// Work, certifications, education and skills — taken from Rajan's résumé.

export const experience = [
  {
    period: "Aug 2026 / Now",
    title: "Software Engineer",
    org: "Innobles Technology Pvt Ltd, Delhi",
    current: true,
    description: "Building and shipping production web software as part of the engineering team.",
    tags: [],
  },
  {
    period: "Sep 2025 / Oct 2025",
    title: "Full Stack Web Development Intern (MERN)",
    org: "CodSoft Pvt Ltd, Remote",
    description:
      "Built a MERN ecommerce platform end to end: REST APIs, MongoDB schemas, JWT auth with role based access, Redux Toolkit state, Cloudinary uploads and PayPal checkout.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
  },
  {
    period: "2025",
    title: "OCI 2025 Certified Developer Professional",
    org: "Oracle",
    description: "Certified in Oracle Cloud Infrastructure services, application deployment and cloud resource management.",
    tags: ["Oracle Cloud", "Deployment", "Cloud"],
  },
  {
    period: "2024",
    title: "Full Stack Development Certification",
    org: "MERN stack training",
    description: "Completed end to end MERN training, building and delivering full stack projects with MongoDB, Express, React and Node.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    period: "Ongoing",
    title: "Competitive Programming",
    org: "LeetCode, GeeksforGeeks, HackerRank",
    description:
      "600+ DSA problems solved in C++: 200+ on LeetCode and 400+ on GeeksforGeeks, plus HackerRank badges in Problem Solving, C++ and SQL.",
    tags: ["C++", "DSA", "Problem Solving"],
  },
];

export const education = [
  {
    period: "2022 / 2026",
    title: "B.Tech, Computer Science & Engineering",
    org: "Budge Budge Institute of Technology, Kolkata",
    description: "Focus on web development, data structures & algorithms and cloud computing.",
  },
  {
    period: "2019 / 2021",
    title: "Class XII (BSEB)",
    org: "Vision Academy, Patna",
    description: "Science stream with JEE Main preparation alongside board studies.",
    result: "74%",
  },
  {
    period: "2019",
    title: "Class X (CBSE)",
    org: "Residential school",
    description: "Hostel years that built independence and self discipline.",
    result: "67%",
  },
];

export const skills = [
  { group: "Languages", items: ["C++", "JavaScript", "SQL"] },
  { group: "Frontend", items: ["React.js", "Redux Toolkit", "Zustand", "Tailwind CSS", "Shadcn UI", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Socket.io", "JWT Auth"] },
  { group: "Data & Cloud", items: ["MongoDB", "PostgreSQL", "MySQL", "AWS EC2", "Oracle Cloud", "Render", "Vercel"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Nginx", "Postman", "Cloudinary"] },
];

export const processSteps = [
  { step: "01", title: "Model the data", text: "Schemas and API contracts first, so the UI has something solid to stand on." },
  { step: "02", title: "Build the API", text: "Express routes with validation, auth and clear error handling." },
  { step: "03", title: "Craft the UI", text: "Responsive React screens with predictable state and fast interactions." },
  { step: "04", title: "Ship & iterate", text: "Deploy to Vercel or Render, test with real users, refine." },
];
