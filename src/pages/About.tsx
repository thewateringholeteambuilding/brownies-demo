import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const FOUNDER_IMG = 'https://images.unsplash.com/photo-1630827020718-3433092696e7?auto=format&fit=crop&w=600&q=85'
const SHOP_IMG = 'https://images.unsplash.com/photo-1536520002442-39764a41e987?auto=format&fit=crop&w=800&q=85'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Brownie's | Barber Shop on Lemmon Ave, Dallas TX</title>
        <meta name="description" content="Brownie's Barber Shop on Lemmon Ave in Dallas. Meet the team, learn the story, and see why 170 people gave us 4.7 stars." />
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
          <span className="section-kicker" style={{ marginBottom: '1rem', display: 'block' }}>Who we are</span>
          <h1 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-warm-white)', marginBottom: '1rem' }}>
            The Barber Shop That Picks Up the Phone
          </h1>
          <p style={{ color: 'var(--color-stone)', lineHeight: 1.6, maxWidth: '500px' }}>
            4317 Lemmon Ave. Oak Lawn, Dallas.
            A neighborhood shop that knows its regulars by name.
          </p>
        </div>
      </section>

      {/* Story section */}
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
        className="about-story"
      >
        <div>
          <img
            src={FOUNDER_IMG}
            alt="Well-groomed man representing Brownie's barber craft"
            width={600}
            height={700}
            loading="lazy"
            style={{
              width: '100%',
              aspectRatio: '4/5',
              objectFit: 'cover',
              borderRadius: 'var(--radius-sm)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          />
        </div>
        <div>
          <h2 style={{ fontSize: 'var(--text-h3)', marginBottom: '1.5rem', color: 'var(--color-brass)' }}>
            The Story
          </h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            Brownie's opened on Lemmon Ave because the neighborhood needed a
            barber shop that actually felt like one. Not a salon with barber chairs.
            Not a chain with a number system. A real shop where you sit down, talk
            about what you want, and leave looking right.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            Every barber here trained on clippers before they trained on conversation.
            We do fades, lineups, hot towel shaves, beard work. We handle all hair
            types. We take walk-ins because that is how barber shops work.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '2rem' }}>
            170 Google reviews at 4.7 stars. That number came from showing up the
            same way every day: on time, prepared, respectful of the chair.
          </p>

          {/* Credibility strip */}
          <div
            style={{
              borderTop: '1px solid var(--color-border-strong)',
              paddingTop: '1.5rem',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem',
            }}
          >
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--color-brass)' }}>4.7</p>
              <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Google Rating</p>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem' }}>170</p>
              <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Reviews</p>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem' }}>Walk-in</p>
              <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Primary</p>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem' }}>Oak Lawn</p>
              <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Neighborhood</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-story {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Shop photo full-bleed */}
      <section style={{ background: 'var(--color-iron)' }}>
        <img
          src={SHOP_IMG}
          alt="Brownie's barber shop interior with warm pendant lighting"
          width={1200}
          height={500}
          loading="lazy"
          style={{
            width: '100%',
            height: 'clamp(250px, 30vw, 450px)',
            objectFit: 'cover',
          }}
        />
      </section>

      {/* CTA */}
      <section
        style={{
          padding: 'var(--space-section) 1.5rem',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: 'var(--text-h2)', marginBottom: '1.5rem' }}>
          Come see the shop.
        </h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
          4317 Lemmon Ave A, Dallas TX 75219.
          Tue - Fri 9 AM - 7 PM. Sat 9 AM - 5 PM.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:+12145550127" className="btn-primary">Call (214) 555-0127</a>
          <Link to="/contact" className="btn-outline">Send a Message</Link>
        </div>
      </section>
    </>
  )
}
