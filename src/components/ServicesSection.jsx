import { services } from '../data/services'

const serviceIcons = {
  kok: '⌂',
  badrum: '◈',
  golv: '▤',
  malning: '✎',
  snickeri: '⚒',
  transport: '↗',
}

export default function ServicesSection({ onSelectService }) {
  return (
    <section className="services-section" id="tjanster" aria-labelledby="services-heading">
      <div className="container">
        <div className="row mb-4 mb-lg-5">
          <div className="col-lg-8">
            <p className="section-label">Våra tjänster</p>
            <h2 className="section-title" id="services-heading">
              Renoveringstjänster för hela hemmet
            </h2>
            <p className="section-lead">
              Vi erbjuder ett brett utbud av tjänster inom renovering och bygg. Välj en
              tjänst för att läsa mer – och begär en kostnadsfri offert när du är redo.
            </p>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {services.map((service) => (
            <div className="col" key={service.id}>
              <article className="service-card">
                <div className="service-icon" aria-hidden="true">
                  <span>{serviceIcons[service.id] || '•'}</span>
                </div>
                <h3>{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <ul className="service-details" aria-label={`Detta ingår i ${service.title.toLowerCase()}`}>
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn-service"
                  onClick={() => onSelectService(service.id)}
                  aria-label={`Begär offert för ${service.title.toLowerCase()}`}
                >
                  Begär offert för tjänsten &rarr;
                </button>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
