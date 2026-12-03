import auth from "../assets/projects/auth.png";
import shopping from "../assets/projects/shopping.png";
import hiring from "../assets/projects/hiring.png";
import recipe from "../assets/projects/recipe.png";

export const RESUME_URL = `${import.meta.env.BASE_URL}rajan_resume_ats_144.pdf`;

export const HERO_CONTENT =
  "I build web apps with React and Node.js, from the screens people use to the APIs behind them.";

export const ABOUT_TEXT =
  "I’m a full-stack developer in Kolkata. I mostly work with the MERN stack and enjoy building practical web apps, from shopping and hiring tools to authentication systems. I use C++ to practice data structures and algorithms.";

export const SKILLS = [
  { area: "Frontend", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"] },
  { area: "Backend", tools: ["Node.js", "Express", "MongoDB", "REST APIs", "JWT", "Socket.IO"] },
  { area: "Tools", tools: ["Git", "Docker", "Postman", "Vercel", "Oracle Cloud"] },
];

export const EXPERIENCE = [
  { title: "Oracle Cloud Infrastructure Certified Developer Professional", detail: "Oracle · 2025" },
  { title: "Full Stack Web Development Certification", detail: "MERN Stack Training · 2024" },
];

export const EDUCATION = [
  { title: "B.Tech in Computer Science and Engineering", detail: "Budge Budge Institute of Technology · MAKAUT" },
  { title: "Higher secondary studies", detail: "Vision Academy, Patna · 2019–2021" },
];

export const PROJECTS = [
  {
    title: "Shopping Website",
    theme: "shop",
    category: "E-commerce",
    image: shopping,
    description: "A storefront with a product catalog, cart, and checkout, plus an admin dashboard for managing products.",
    technologies: ["React", "Redux", "shadcn/ui", "Express", "MongoDB"],
    liveLink: "https://shoping-website-theta.vercel.app/",
    github: "https://github.com/RajanKumar5665/shoping-website",
  },
  {
    title: "MERN Authentication System",
    theme: "auth",
    category: "Authentication",
    image: auth,
    description: "A standalone account system with email OTP verification, JWT-based sessions, and password reset through a REST API.",
    technologies: ["React", "Express", "MongoDB", "JWT", "Nodemailer"],
    liveLink: "https://mern-authenication-three.vercel.app/",
    github: "https://github.com/RajanKumar5665/MERN-AUTHENICATION",
  },
  {
    title: "Skill Hire",
    theme: "hiring",
    category: "Hiring portal",
    image: hiring,
    description: "A hiring portal where employers can post jobs, search by skill, and track applications.",
    technologies: ["React", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    liveLink: "https://skill-h-ire.vercel.app/",
    github: "https://github.com/RajanKumar5665/SkillHIre",
  },
  {
    title: "AI Recipe Generator",
    theme: "recipe",
    category: "AI web app",
    image: recipe,
    description: "A Gemini-powered app that turns ingredients on hand and dietary preferences into step-by-step recipes.",
    technologies: ["React", "Express", "Gemini API", "MongoDB"],
    liveLink: "https://ai-recipe-genrator-henna.vercel.app/",
    github: "https://github.com/RajanKumar5665/Ai-recipe-Genrator",
  },
];

export const CONTACT = {
  address: "Kolkata, West Bengal",
  phoneNo: "+91 9693153290",
  email: "rk4009023@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajan-mandal-64b426294",
  github: "https://github.com/RajanKumar5665",
};
