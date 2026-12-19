import { useEffect, useState } from 'react'
import { company } from '../data/company'
import { services } from '../data/services'

const initialValues = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
}

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Ange ditt namn.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Namnet måste innehålla minst 2 tecken.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Ange ditt telefonnummer.'
  } else if (!/^[+]?[\d\s\-()]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Ange ett giltigt telefonnummer.'
  }

  if (!values.email.trim()) {
    errors.email = 'Ange din e-postadress.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Ange en giltig e-postadress (till exempel namn@exempel.se).'
  }

  if (!values.service) {
    errors.service = 'Välj vilken tjänst du är intresserad av.'
  }

  if (!values.message.trim()) {
    errors.message = 'Beskriv kort vad du behöver hjälp med.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Meddelandet behöver vara minst 10 tecken.'
  }

  return errors
}

export default function QuoteFormSection({ selectedService, onServiceConsumed }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }))
      setErrors((prev) => {
        if (!prev.service) return prev
        const next = { ...prev }
        delete next.service
        return next
      })
      if (onServiceConsumed) onServiceConsumed()
    }
  }, [selectedService, onServiceConsumed])

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (touched[name]) {
      const nextErrors = validate(nextValues)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validate(values)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({
      name: true,
      phone: true,
      email: true,
      service: true,
      message: true,
    })

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    // Simulerad skickning för prototypen.
    window.setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 700)
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setSubmitted(false)
  }

  const fieldClass = (name) =>
    `form-control${touched[name] && errors[name] ? ' is-invalid' : ''}`
  const selectClass = (name) =>
    `form-select${touched[name] && errors[name] ? ' is-invalid' : ''}`

  return (
    <section className="quote-section" id="offert" aria-labelledby="quote-heading">
      <div className="container">
        <div className="row mb-4 mb-lg-5">
          <div className="col-lg-8">
            <p className="section-label">Begär offert</p>
            <h2 className="section-title" id="quote-heading">
              Berätta om ditt projekt
            </h2>
            <p className="section-lead">
              Fyll i formuläret så återkommer vi med en kostnadsfri offert. Du kan också
              ringa eller mejla oss direkt – vi svarar gärna på dina frågor.
            </p>
          </div>
        </div>

        <div className="row g-4 g-lg-5">
          <div className="col-lg-7">
            <div className="quote-card">
              {submitted ? (
                <div className="submit-success" role="status" aria-live="polite">
                  <div className="success-icon" aria-hidden="true">
                    ✓
                  </div>
                  <h3>Tack för din förfrågan!</h3>
                  <p>
                    Detta är en prototyp. I den riktiga versionen skickas din förfrågan
                    till oss och vi återkommer så snart som möjligt med en kostnadsfri
                    offert.
                  </p>
                  <p className="mb-4">
                    <strong>Sammanfattning:</strong> {values.name} – {services.find((s) => s.id === values.service)?.title || 'Tjänst'}
                  </p>
                  <button type="button" className="btn btn-outline-ink" onClick={handleReset}>
                    Skicka en ny förfrågan
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">
                        Namn <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={fieldClass('name')}
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Ditt för- och efternamn"
                        aria-required="true"
                        aria-invalid={touched.name && !!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        required
                      />
                      {touched.name && errors.name && (
                        <div className="invalid-feedback" id="name-error" role="alert">
                          {errors.name}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label">
                        Telefon <span className="text-danger">*</span>
                      </label>
                      <input
                        type="tel"
                        className={fieldClass('phone')}
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Till exempel 070-123 45 67"
                        aria-required="true"
                        aria-invalid={touched.phone && !!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        required
                      />
                      {touched.phone && errors.phone && (
                        <div className="invalid-feedback" id="phone-error" role="alert">
                          {errors.phone}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">
                        E-post <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className={fieldClass('email')}
                        id="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="namn@exempel.se"
                        aria-required="true"
                        aria-invalid={touched.email && !!errors.email}
                        aria-describedby={errors.email ? 'email-error' : 'email-help'}
                        required
                      />
                      {touched.email && errors.email ? (
                        <div className="invalid-feedback" id="email-error" role="alert">
                          {errors.email}
                        </div>
                      ) : (
                        <div className="form-text-muted" id="email-help">
                          Vi använder din e-post endast för att svara på din förfrågan.
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="service" className="form-label">
                        Tjänst <span className="text-danger">*</span>
                      </label>
                      <select
                        className={selectClass('service')}
                        id="service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={touched.service && !!errors.service}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        required
                      >
                        <option value="">Välj en tjänst</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                        <option value="annat">Annat / vet inte ännu</option>
                      </select>
                      {touched.service && errors.service && (
                        <div className="invalid-feedback" id="service-error" role="alert">
                          {errors.service}
                        </div>
                      )}
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label">
                        Meddelande <span className="text-danger">*</span>
                      </label>
                      <textarea
                        className={fieldClass('message')}
                        id="message"
                        name="message"
                        rows="5"
                        value={values.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Beskriv ditt projekt, till exempel storlek, önskad tid och andra detaljer..."
                        aria-required="true"
                        aria-invalid={touched.message && !!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        required
                      />
                      {touched.message && errors.message && (
                        <div className="invalid-feedback" id="message-error" role="alert">
                          {errors.message}
                        </div>
                      )}
                    </div>

                    <div className="col-12">
                      <p className="form-text-muted mb-3">
                        Fält markerade med <span className="text-danger">*</span> är obligatoriska.
                      </p>
                      <button type="submit" className="btn btn-accent btn-lg" disabled={isSubmitting}>
                        {isSubmitting ? 'Skickar...' : 'Skicka förfrågan'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="col-lg-5">
            <div className="contact-aside" id="kontakt">
              <p className="section-label">Kontakta oss direkt</p>
              <h3 className="h4 mb-3">
                Vi finns här för dig
              </h3>
              <p className="text-secondary mb-4">
                Föredrar du att prata direkt? Ring eller mejla oss så hjälper vi dig vidare.
              </p>

              <div className="contact-method">
                <div className="contact-method-icon" aria-hidden="true">☎</div>
                <div>
                  <h3>Telefon</h3>
                  <p>
                    <a href={company.phoneHref}>{company.phone}</a>
                  </p>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon" aria-hidden="true">✉</div>
                <div>
                  <h3>E-post</h3>
                  <p>
                    <a href={company.emailHref}>{company.email}</a>
                  </p>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon" aria-hidden="true">📍</div>
                <div>
                  <h3>Adress</h3>
                  <p>{company.address}</p>
                </div>
              </div>

              <div className="contact-note">
                <strong>Kostnadsfri offert.</strong> Berätta vad du vill ha hjälp med så
                ger vi en tydlig offert anpassad efter ditt projekt och dina behov.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
