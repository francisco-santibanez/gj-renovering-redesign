import { useCallback, useState } from "react";
import aboutImage from "./assets/about-demo.jpg";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import ServicesSection from "./components/ServicesSection";
import ProcessSection from "./components/ProcessSection";
import QuoteFormSection from "./components/QuoteFormSection";
import Footer from "./components/Footer";

function App() {
  const [selectedService, setSelectedService] = useState("");

  const handleSelectService = useCallback((serviceId) => {
    setSelectedService(serviceId);
    const target = document.getElementById("offert");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleServiceConsumed = useCallback(() => {
    setSelectedService("");
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />

        <section
          className="about-section"
          id="om-oss"
          aria-labelledby="about-heading"
        >
          <div className="container">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-5">
                <div className="about-visual">
                  <img
                    className="about-visual-image"
                    src={aboutImage}
                    alt="Två hantverkare arbetar med en kap- och gersåg inomhus"
                  />
                  <div className="about-visual-caption">
                    <span className="caption-label">Demobild</span>
                    <p className="mb-0">
                      Bild av{" "}
                      <a
                        href="https://unsplash.com/photos/man-standing-infront-of-miter-saw-WEWTGkPUVT0"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Annie Gray på Unsplash
                      </a>
                      . Visar inte ett G&amp;J Renovering-projekt.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <p className="section-label">Om oss</p>
                <h2 className="section-title" id="about-heading">
                  En renoveringspartner du kan lita på
                </h2>
                <p className="section-lead mb-3">
                  G&amp;J Renovering utför renoveringar, ombyggnationer och
                  tillbyggnader för både privatpersoner och företag. Vi tar oss
                  an jobb i alla storlekar – från mindre uppdrag till större
                  projekt.
                </p>
                <p className="text-secondary">
                  Vårt mål är att göra renoveringen enkel och trygg för dig. Vi
                  lyssnar på dina önskemål, ger tydliga besked och levererar ett
                  hantverk med hög kvalitet i varje detalj.
                </p>
                <ul className="about-points">
                  <li>Helhetslösningar som sparar tid och minskar krångel</li>
                  <li>Tydlig kommunikation före, under och efter arbetet</li>
                  <li>Kostnadsfri offert anpassad efter ditt behov</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection onSelectService={handleSelectService} />
        <ProcessSection />
        <QuoteFormSection
          selectedService={selectedService}
          onServiceConsumed={handleServiceConsumed}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
