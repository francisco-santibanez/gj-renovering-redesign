import { processSteps } from '../data/content'

export default function ProcessSection() {
  return (
    <section className="process-section" id="sa-funkar-det" aria-labelledby="process-heading">
      <div className="container">
        <div className="row mb-4 mb-lg-5">
          <div className="col-lg-7">
            <p className="section-label">Så funkar det</p>
            <h2 className="section-title" id="process-heading">
              En enkel väg från idé till färdigt resultat
            </h2>
            <p className="section-lead">
              Vi gör det lätt att komma igång. Du får en tydlig process, en ärlig dialog
              och ett resultat du kan känna dig trygg med.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {processSteps.map((step) => (
            <div className="col-md-4" key={step.number}>
              <div className="process-step">
                <div className="process-number" aria-hidden="true">
                  {step.number}
                </div>
                <h3>
                  <span className="visually-hidden">Steg {parseInt(step.number, 10)}: </span>
                  {step.title}
                </h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
