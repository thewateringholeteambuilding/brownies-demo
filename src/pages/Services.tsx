import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const allServices = [
  {
    id: 'classic-cuts',
    name: 'Classic Cuts',
    price: '$30',
    desc: 'Full consultation, shampoo, scissor or clipper cut, and styled finish. All hair types and textures. This is the standard.',
    ideal: 'Ideal for: regular maintenance, first-time visits, professionals',
  },
  {
    id: 'precision-fades',
    name: 'Precision Fades',
    price: '$35',
    desc: 'Zero-guard blend from skin to your chosen length. Skin fade, drop fade, taper fade, mid fade. Bald fades start here too. Tell us where the blend starts.',
    ideal: 'Ideal for: fade enthusiasts, guys who want a sharp gradient',
  },
  {
    id: 'beard-work',
    name: 'Beard Work',
    price: '$20',
    desc: 'Shape, line, and define. Straight razor edge-up on the cheeks and neckline. Beard oil finish. Standalone service or add to any cut.',
    ideal: 'Ideal for: beard maintenance between cuts, shape-ups before events',
  },
  {
    id: 'hot-towel-shaves',
    name: 'Hot Towel Shaves',
    price: '$40',
    desc: 'Hot lather, two-pass straight razor shave, hot towel compress, cold towel close, aftershave balm. The full ritual. 25 minutes in the chair.',
    ideal: 'Ideal for: special occasions, weekly grooming routine, experiencing real barbering',
  },
  {
    id: 'lineups',
    name: 'Lineups / Edge-Ups',
    price: '$15',
    desc: 'Crisp hairline cleanup with straight razor. Temples, nape, sideburns, forehead. Quick service, sharp results.',
    ideal: 'Ideal for: between-cut touch-ups, event prep',
  },
  {
    id: 'kids-cuts',
    name: 'Kids Cuts',
    price: '$20',
    desc: 'Ages 12 and under. Same attention, same tools, same result. We take our time. No rushing, no stress.',
    ideal: 'Ideal for: first cuts, back-to-school, regular shape-ups',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services and Pricing | Brownie's Barber Shop, Dallas TX</title>
        <meta name="description" content="Full service menu and pricing at Brownie's Barber Shop. Classic cuts $30, precision fades $35, beard work $20, hot towel shaves $40, kids cuts $20." />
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
          <span className="section-kicker" style={{ marginBottom: '1rem', display: 'block' }}>What we do</span>
          <h1 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-warm-white)', marginBottom: '1rem' }}>
            Services and Pricing
          </h1>
          <p style={{ color: 'var(--color-stone)', lineHeight: 1.6, maxWidth: '500px' }}>
            Every price is listed. Every service is explained. No surprises in the chair.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--space-section) 1.5rem', width: '100%' }}>
        {allServices.map((svc, i) => (
          <div
            key={svc.id}
            id={svc.id}
            className="iron-card"
            style={{
              padding: '2rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', color: 'var(--color-text-muted)', letterSpacing: '0.1em' }}>
                  0{i + 1}
                </span>
                <h2 style={{ fontSize: 'var(--text-h3)', margin: 0 }}>{svc.name}</h2>
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--color-brass)' }}>
                {svc.price}
              </span>
            </div>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
              {svc.desc}
            </p>
            <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', color: 'var(--color-brass)', letterSpacing: '0.04em' }}>
              {svc.ideal}
            </p>
          </div>
        ))}

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn-primary">Book a Visit</Link>
          <a href="tel:+12145550127" className="btn-outline">Call (214) 555-0127</a>
        </div>
      </section>
    </>
  )
}
