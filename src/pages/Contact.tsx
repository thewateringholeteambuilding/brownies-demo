import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { Phone, MapPin, Clock } from 'lucide-react'

const serviceOptions = [
  'Classic Cut',
  'Precision Fade',
  'Beard Work',
  'Hot Towel Shave',
  'Lineup / Edge-Up',
  'Kids Cut',
  'Other',
]

const serviceHints: Record<string, string> = {
  'Classic Cut': 'Helpful: hair type, preferred length, any reference photos.',
  'Precision Fade': 'Helpful: skin, mid, taper, or drop? Low, mid, or high?',
  'Beard Work': 'Helpful: shape only, or full line-up? Preferred length.',
  'Hot Towel Shave': 'Helpful: first time? Any skin sensitivities.',
  'Lineup / Edge-Up': 'Quick cleanup between cuts. Just show up.',
  'Kids Cut': 'Helpful: child age, any specific style requests.',
  'Other': 'Tell us what you need.',
}

export default function Contact() {
  const [service, setService] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement)?.value
    if (honeypot) return
    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact | Brownie's Barber Shop, Dallas TX</title>
        <meta name="description" content="Contact Brownie's Barber Shop at (214) 555-0127 or visit us at 4317 Lemmon Ave A, Dallas TX. Walk-ins welcome Tue-Sat." />
      </Helmet>

      {/* Header */}
      <section
        style={{
          background: 'var(--color-iron)',
          padding: 'clamp(3rem, 6vw, 5rem) 1.5rem',
          borderBottom: '2px solid var(--color-brass)',
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <span className="section-kicker" style={{ marginBottom: '1rem', display: 'block' }}>Get in touch</span>
          <h1 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-warm-white)', marginBottom: '1rem' }}>
            Walk In. Call. Or Drop a Line.
          </h1>
          <p style={{ color: 'var(--color-stone)', lineHeight: 1.6 }}>
            Walk-ins are the fastest path to the chair.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: 'var(--space-section) 1.5rem',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'start',
        }}
        className="contact-grid"
      >
        {/* Left: info */}
        <div>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Phone size={16} style={{ color: 'var(--color-brass)' }} />
              <span style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>Phone</span>
            </div>
            <a href="tel:+12145550127" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-brass)' }}>
              (214) 555-0127
            </a>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <MapPin size={16} style={{ color: 'var(--color-brass)' }} />
              <span style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>Address</span>
            </div>
            <p style={{ fontWeight: 600 }}>4317 Lemmon Ave A</p>
            <p style={{ color: 'var(--color-text-muted)' }}>Dallas, TX 75219</p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Clock size={16} style={{ color: 'var(--color-brass)' }} />
              <span style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>Hours</span>
            </div>
            <p style={{ marginBottom: '0.3rem' }}>Tue - Fri: 9 AM - 7 PM</p>
            <p style={{ marginBottom: '0.3rem' }}>Saturday: 9 AM - 5 PM</p>
            <p style={{ color: 'var(--color-text-muted)' }}>Sunday - Monday: Closed</p>
          </div>

          {/* Map embed */}
          <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-card)', marginTop: '1rem' }}>
            <iframe
              src="https://maps.google.com/maps?q=4317+Lemmon+Ave+A+Dallas+TX+75219&output=embed"
              width="100%"
              height="250"
              loading="lazy"
              style={{ display: 'block', border: 'none' }}
              title="Brownie's Barber Shop location"
              aria-label="Map showing Brownie's at 4317 Lemmon Ave, Dallas TX"
            />
          </div>
        </div>

        {/* Right: form */}
        <div>
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              style={{
                background: 'var(--color-brass-subtle)',
                border: '1px solid var(--color-brass)',
                padding: '2rem',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center',
              }}
            >
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Message received.</h2>
              <p style={{ color: 'var(--color-text-muted)' }}>
                We will get back to you within one business day.
                Or call us directly at{' '}
                <a href="tel:+12145550127" style={{ color: 'var(--color-brass)', fontWeight: 600 }}>(214) 555-0127</a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Honeypot */}
              <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                <label htmlFor="company_website">Do not fill this</label>
                <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="name" style={{ display: 'block', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: 'var(--border-standard)',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    background: 'var(--color-surface)',
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="phone" style={{ display: 'block', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: 'var(--border-standard)',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    background: 'var(--color-surface)',
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="service" style={{ display: 'block', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: 'var(--border-standard)',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    background: 'var(--color-surface)',
                  }}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {service && serviceHints[service] && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-brass)', marginTop: '0.4rem', fontFamily: 'var(--font-accent)' }}>
                    {serviceHints[service]}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="message" style={{ display: 'block', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: 'var(--border-standard)',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    background: 'var(--color-surface)',
                    resize: 'vertical',
                  }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Send Message
              </button>

              <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                Prefer to call?{' '}
                <a href="tel:+12145550127" style={{ color: 'var(--color-brass)', fontWeight: 600 }}>(214) 555-0127</a>
              </p>
            </form>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  )
}
