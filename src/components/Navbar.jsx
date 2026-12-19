import { navLinks } from "../data/content";
import { company } from "../data/company";

export default function Navbar() {
  const handleNavClick = () => {
    const nav = document.getElementById("mainNav");
    const toggler = document.querySelector(".navbar-toggler");
    if (nav && nav.classList.contains("show") && toggler) {
      toggler.click();
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      aria-label="Huvudnavigering"
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center"
          href="#top"
          aria-label={`${company.name} – startsida`}
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt="G&J Renovering"
            className="brand-logo"
            width="300"
            height="48"
          />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Öppna meny"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className="nav-link"
                  href={link.href}
                  onClick={handleNavClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <a
                className="btn btn-accent"
                href="#offert"
                onClick={handleNavClick}
              >
                Begär offert
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
