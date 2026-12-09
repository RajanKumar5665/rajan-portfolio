import { site } from "./config/site";
import { experience, education } from "./data/experience";
import { MotionProvider } from "./hooks/motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectGrid from "./components/ProjectGrid";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const { preferences } = site;
const hasJourney = (preferences.showExperience && experience.length > 0) || (preferences.showEducation && education.length > 0);

// Only link to sections that actually render.
const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  hasJourney && { id: "experience", label: "Journey" },
  { id: "contact", label: "Contact" },
].filter(Boolean);

export default function App() {
  return (
    <MotionProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header links={links} />
      <main id="main">
        <Hero />
        <ProjectGrid />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
