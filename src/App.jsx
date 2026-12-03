import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="page-width">
        <Hero />
        <Project />
        <About />
        <Contact />
      </main>
      <footer className="site-footer page-width">
        <p>© {new Date().getFullYear()} Rajan Mandal</p>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
