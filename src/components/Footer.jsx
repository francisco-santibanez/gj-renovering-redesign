import { company } from "../data/company";
import { navLinks } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <div className="footer-brand-wrap mb-3">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="G&J Renovering"
                className="footer-logo"
                width="300"
                height="48"
                loading="lazy"
              />
            </div>
            <p className="footer-about">
              Vi hjälper privatpersoner och fastighetsägare i {company.area} med
              renovering, bygg och praktiska helhetslösningar – med kvalitet och
              tydlig dialog i varje steg.
            </p>
          </div>

          <div className="col-sm-6 col-lg-3 offset-lg-1">
            <h3>Snabblänkar</h3>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#offert">Begär offert</a>
              </li>
            </ul>
          </div>

          <div className="col-sm-6 col-lg-4">
            <h3>Kontakt</h3>
            <p className="footer-contact-item">
              <strong style={{ color: "#e6ecef" }}>{company.legalName}</strong>
            </p>
            <p className="footer-contact-item">{company.address}</p>
            <p className="footer-contact-item">
              Telefon: <a href={company.phoneHref}>{company.phone}</a>
            </p>
            <p className="footer-contact-item">
              E-post: <a href={company.emailHref}>{company.email}</a>
            </p>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>
            © {year} {company.legalName}. Alla rättigheter förbehållna.
          </span>
          <span>Webbplatsprototyp framtagen för designpresentation.</span>
        </div>
      </div>
    </footer>
  );
}
