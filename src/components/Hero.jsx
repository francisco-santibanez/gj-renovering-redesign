import { company } from "../data/company";
import heroImage from "../assets/hero-demo.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-7">
            <p className="hero-eyebrow">Renoveringsfirma i {company.area}</p>
            <h1>Vi förverkligar dina idéer med kvalitet i varje detalj</h1>
            <p className="hero-lead">
              G&amp;J Renovering hjälper dig med allt från kök och badrum till
              golv, målning och snickeri. Vi erbjuder helhetslösningar med
              tydlig dialog och en kostnadsfri offert – anpassad efter ditt
              projekt.
            </p>
            <div className="hero-actions">
              <a className="btn btn-accent btn-lg" href="#offert">
                Begär kostnadsfri offert
              </a>
              <a className="btn btn-outline-ink btn-lg" href="#tjanster">
                Se våra tjänster
              </a>
            </div>
            <p className="hero-note">
              <strong>Tryggt och personligt.</strong> Vi lyssnar på dina behov
              och ger en ärlig rekommendation för just ditt hem.
            </p>
          </div>
          <div className="col-lg-5">
            <div className="hero-visual">
              <img
                className="hero-visual-image"
                src={heroImage}
                alt="Ljust vardagsrum med soffa, gröna växter och stora fönster"
              />
              <div className="hero-visual-caption">
                <span className="caption-label">Demobild</span>
                <p className="mb-0">
                  Inspirationsbild av{" "}
                  <a
                    href="https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window-OtXADkUh3-I"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Minh Pham på Unsplash
                  </a>
                  . Ersätt med en egen projektbild när en finns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
