export default function Navbar() {
  return (
    <header id="home" className="site-header page-width">
      <a className="brand" href="#home" aria-label="Rajan Mandal home">
        <span className="brand-mark" aria-hidden="true">RM</span>
        <span className="brand-name">Rajan Mandal</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#contact" className="nav-contact">Contact</a>
      </nav>
    </header>
  );
}
