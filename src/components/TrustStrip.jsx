import { trustPoints } from '../data/content'

const icons = ['✦', '✉', '☑', '%']

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Fördelar med G&J Renovering">
      <div className="container">
        <div className="row g-4">
          {trustPoints.map((point, index) => (
            <div className="col-sm-6 col-lg-3" key={point.title}>
              <div className="trust-item d-flex d-sm-block gap-3 gap-sm-0">
                <div className="trust-icon" aria-hidden="true">
                  <span>{icons[index]}</span>
                </div>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
