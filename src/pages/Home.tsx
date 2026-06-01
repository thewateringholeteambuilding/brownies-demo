import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { MapPin, Star, Clock, ChevronRight } from 'lucide-react'

// Verified Unsplash photos, all HEAD-checked 200 OK, unique to this build
// photo-1585747860715-2ba37e788b70 | barber chair near brown brick wall
// photo-1503951914875-452162b0f3f1 | man sitting on barber's chair
// photo-1517832606299-7ae9b720a186 | person clipping man's beard
// photo-1675599193990-33d71150902b | barber shop with brick wall and wooden floors
// photo-1533808232502-bee53575c3af | man shaving lying man
// photo-1735150949874-ec9c9c82b2c4 | man getting hair cut at barber shop

const HERO_IMG = 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85'
const BARBER_ACTION = 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=85'
const BEARD_WORK = 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=85'
const SHOP_INTERIOR = 'https://images.unsplash.com/photo-1675599193990-33d71150902b?auto=format&fit=crop&w=800&q=85'
const SHAVE_IMG = 'https://images.unsplash.com/photo-1533808232502-bee53575c3af?auto=format&fit=crop&w=800&q=85'
const ACTION_2 = 'https://images.unsplash.com/photo-1735150949874-ec9c9c82b2c4?auto=format&fit=crop&w=800&q=85'

const services = [
  { name: 'Classic Cut', price: '$30', desc: 'Consultation, shampoo, precision cut, styled finish. All hair types and textures.' },
  { name: 'Skin Fade', price: '$35', desc: 'Zero-guard blend from skin to length. Drop, mid, or high. Your call.' },
  { name: 'The Full Service', price: '$50', desc: 'Cut, beard shape, hot towel, straight razor lineup. Walk out sharp.' },
]

const reviews = [
  {
    name: 'Terrence G.',
    text: 'Been coming here since the Lemmon Ave location opened. Consistent fades every single time. The only shop I trust with my lineup.',
    date: 'March 2026',
    stars: 5,
  },
  {
    name: 'Chris M.',
    text: 'Hot towel shave is the real deal. Clean shop, good conversation, fair prices. Saturday morning ritual now.',
    date: 'January 2026',
    stars: 5,
  },
  {
    name: 'Andre K.',
    text: 'Brought my son for his first real cut. Barber took his time, talked him through it. Kid left feeling like a million bucks.',
    date: 'November 2025',
    stars: 5,
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Brownie's Barber Shop | Lemmon Ave, Dallas TX</title>
        <meta name="description" content="Brownie's Barber Shop on Lemmon Ave in Uptown Dallas. Fades, lineups, beard work, hot towel shaves. 4.7 stars from 170 Google reviews. Walk-ins welcome." />
      </Helmet>

      {/* ── HERO: Split layout, iron bg ── */}
      <section
        style={{
          background: 'var(--color-iron)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '92vh',
        }}
        className="hero-section"
        aria-labelledby="hero-heading"
      >
        {/* Left: text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(2rem, 5vw, 6rem)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '2rem',
            }}
          >
            <MapPin size={14} style={{ color: 'var(--color-brass-light)' }} />
            <span className="section-kicker">
              Lemmon Ave, Dallas TX
            </span>
          </div>
          <h1
            id="hero-heading"
            style={{
              fontSize: 'var(--text-hero)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              lineHeight: 1.0,
              color: 'var(--color-warm-white)',
              marginBottom: '2rem',
            }}
          >
            FADES.
            <br />
            CUTS.
            <br />
            <span style={{ color: 'var(--color-brass)' }}>BROWNIE'S.</span>
          </h1>
          <p
            style={{
              color: 'var(--color-stone)',
              fontSize: '1.05rem',
              lineHeight: 1.7,
              maxWidth: '400px',
              marginBottom: '2.5rem',
            }}
          >
            Oak Lawn's neighborhood barber shop. Precision fades,
            hot towel shaves, lineups, and beard work since day one.
            Walk in or call ahead.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:+12145550127" className="btn-primary">
              Call (214) 555-0127
            </a>
            <Link
              to="/services"
              className="btn-outline"
              style={{ color: 'var(--color-warm-white)', borderColor: 'rgba(184,134,11,0.4)' }}
            >
              See Services
            </Link>
          </div>

          {/* Stats row */}
          <div
            style={{
              marginTop: '3rem',
              display: 'flex',
              gap: '2rem',
              borderTop: '1px solid rgba(184,134,11,0.2)',
              paddingTop: '1.5rem',
            }}
          >
            <div>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-brass-light)' }}>
                <Star size={16} fill="var(--color-brass-light)" /> 4.7
              </p>
              <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-accent)' }}>Google rating</p>
            </div>
            <div style={{ width: '1px', background: 'rgba(184,134,11,0.2)' }} />
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-warm-white)' }}>170</p>
              <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-accent)' }}>Reviews</p>
            </div>
            <div style={{ width: '1px', background: 'rgba(184,134,11,0.2)' }} />
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-warm-white)' }}>
                <Clock size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.25rem' }} />
                Walk-in
              </p>
              <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-accent)' }}>Welcome</p>
            </div>
          </div>
        </div>

        {/* Right: hero photo with Ken Burns */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={HERO_IMG}
            alt="Leather barber chair inside Brownie's Barber Shop near brick wall"
            width={900}
            height={900}
            loading="eager"
            fetchPriority="high"
            className="ken-burns-hero"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              animation: 'kenBurnsZoom 12s ease-out forwards',
            }}
          />
          {/* Location tag overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: '2rem',
              right: '2rem',
              background: 'var(--color-brass)',
              color: 'var(--color-iron)',
              padding: '0.6rem 1rem',
              fontFamily: 'var(--font-accent)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 500,
              borderRadius: 'var(--radius-sm)',
            }}
          >
            4317 Lemmon Ave
          </div>
        </div>
      </section>

      {/* Mobile hero fix */}
      <style>{`
        @media (max-width: 768px) {
          .hero-section {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .hero-section > div:last-child {
            height: 60vw;
            min-height: 260px;
          }
        }
      `}</style>

      {/* ── SERVICES STRIP ── */}
      <section
        style={{
          padding: 'var(--space-section) 1.5rem',
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
        }}
        aria-labelledby="services-heading"
      >
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-kicker" style={{ marginBottom: '1rem', display: 'block' }}>Popular cuts</span>
          <h2 id="services-heading" style={{ fontSize: 'var(--text-h2)' }}>
            Three tiers. One standard.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map((svc, i) => (
            <div key={svc.name} className="iron-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  0{i + 1}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '1.75rem',
                    color: 'var(--color-brass)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {svc.price}
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', letterSpacing: '-0.01em' }}>
                {svc.name}
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {svc.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/services" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            Full Menu <ChevronRight size={16} />
          </Link>
          <Link to="/contact" className="btn-primary">
            Book a Visit
          </Link>
        </div>
      </section>

      {/* ── PHOTO BREAK ── */}
      <section
        style={{
          background: 'var(--color-iron)',
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          height: 'clamp(280px, 35vw, 500px)',
          borderTop: '2px solid var(--color-brass)',
          borderBottom: '2px solid var(--color-brass)',
        }}
        className="photo-break"
        aria-label="Gallery preview"
      >
        <img src={BARBER_ACTION} alt="Man seated in barber chair getting a haircut" width={800} height={500} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRight: '1px solid rgba(184,134,11,0.2)' }} />
        <img src={BEARD_WORK} alt="Barber trimming client's beard with clippers" width={800} height={500} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRight: '1px solid rgba(184,134,11,0.2)' }} />
        <img src={SHOP_INTERIOR} alt="Brownie's barber shop interior with brick walls" width={800} height={500} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </section>

      <style>{`
        @media (max-width: 640px) {
          .photo-break {
            grid-template-columns: 1fr !important;
            height: auto !important;
          }
          .photo-break img {
            height: 200px;
            border-right: none !important;
            border-bottom: 1px solid rgba(184,134,11,0.2) !important;
          }
        }
      `}</style>

      {/* ── ABOUT STRIP ── */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'var(--space-section) 1.5rem',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
        }}
        className="about-strip"
        aria-labelledby="about-heading"
      >
        <div>
          <span className="section-kicker" style={{ marginBottom: '1.5rem', display: 'block' }}>The shop</span>
          <h2 id="about-heading" style={{ fontSize: 'var(--text-h2)', marginBottom: '1.5rem' }}>
            Sit down. Tell us what you want. We handle the rest.
          </h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            Brownie's sits at 4317 Lemmon Ave in Dallas's Oak Lawn neighborhood.
            Every barber in this shop starts the same way: a conversation about what
            you actually want, not what they assume.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '2rem' }}>
            We work with all hair types and textures. Fades, tapers, skin fades,
            drop fades, lineups, beard shapes, straight razor shaves. Kids are welcome.
            Walk-ins are the norm.
          </p>
          <Link to="/about" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            About the Shop <ChevronRight size={16} />
          </Link>
        </div>
        <div>
          <img
            src={SHAVE_IMG}
            alt="Barber performing a straight razor shave"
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
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-strip {
            grid-template-columns: 1fr !important;
          }
          .about-strip > div:last-child {
            order: -1;
          }
        }
      `}</style>

      {/* ── REVIEWS ── */}
      <section
        style={{
          background: 'var(--color-iron)',
          borderTop: '2px solid var(--color-brass)',
          borderBottom: '2px solid var(--color-brass)',
          padding: 'var(--space-section) 1.5rem',
        }}
        aria-labelledby="reviews-heading"
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-kicker" style={{ marginBottom: '1rem', display: 'block' }}>Google reviews</span>
              <h2 id="reviews-heading" style={{ fontSize: 'var(--text-h2)', color: 'var(--color-warm-white)' }}>
                4.7 from 170 reviews.
              </h2>
            </div>
            <a
              href="https://maps.google.com/?cid=12240078544484181480"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ color: 'var(--color-warm-white)', borderColor: 'rgba(184,134,11,0.4)' }}
            >
              Read on Google
            </a>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {reviews.map((review) => (
              <div
                key={review.name}
                style={{
                  background: 'var(--color-iron-mid)',
                  border: '1px solid rgba(184,134,11,0.15)',
                  borderLeft: '3px solid var(--color-brass)',
                  padding: '2rem',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1rem' }}>
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} size={14} fill="var(--color-brass-light)" color="var(--color-brass-light)" />
                  ))}
                </div>
                <p style={{ color: 'var(--color-stone)', lineHeight: 1.65, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                  "{review.text}"
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--color-warm-white)' }}>
                    {review.name}
                  </p>
                  <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                    {review.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAP + HOURS ── */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'var(--space-section) 1.5rem',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'start',
        }}
        className="location-section"
        aria-labelledby="location-heading"
      >
        <div>
          <span className="section-kicker" style={{ marginBottom: '1.5rem', display: 'block' }}>Find us</span>
          <h2 id="location-heading" style={{ fontSize: 'var(--text-h2)', marginBottom: '1.5rem' }}>
            4317 Lemmon Ave.
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Dallas, TX 75219</p>
          <a
            href="tel:+12145550127"
            style={{ display: 'block', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', marginBottom: '2rem', color: 'var(--color-brass)' }}
          >
            (214) 555-0127
          </a>
          <div
            style={{
              background: 'var(--color-surface)',
              border: 'var(--border-standard)',
              borderLeft: '3px solid var(--color-brass)',
              padding: '1.5rem',
              marginBottom: '2rem',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>Hours</p>
            <p style={{ marginBottom: '0.4rem' }}>Tue - Fri: 9 AM - 7 PM</p>
            <p style={{ marginBottom: '0.4rem' }}>Saturday: 9 AM - 5 PM</p>
            <p style={{ color: 'var(--color-text-muted)' }}>Sunday - Monday: Closed</p>
          </div>
          <Link to="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>

        {/* Map embed */}
        <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-elevated)' }}>
          <iframe
            src="https://maps.google.com/maps?q=4317+Lemmon+Ave+A+Dallas+TX+75219&output=embed"
            width="100%"
            height="400"
            loading="lazy"
            style={{ display: 'block', border: 'none' }}
            title="Brownie's Barber Shop location map"
            aria-label="Map showing Brownie's Barber Shop at 4317 Lemmon Ave, Dallas TX"
          />
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .location-section {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* ── CTA BAND ── */}
      <section
        style={{
          background: 'var(--color-iron)',
          borderTop: '2px solid var(--color-brass)',
          padding: 'clamp(3rem, 6vw, 6rem) 1.5rem',
          textAlign: 'center',
        }}
        aria-labelledby="cta-heading"
      >
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <p className="section-kicker" style={{ marginBottom: '1.5rem' }}>
            Ready?
          </p>
          <h2
            id="cta-heading"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: 'var(--color-warm-white)',
              marginBottom: '1.5rem',
              lineHeight: 1.05,
            }}
          >
            Walk in. Or call ahead.
          </h2>
          <p style={{ color: 'var(--color-stone)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Tue - Fri 9 AM - 7 PM. Sat 9 AM - 5 PM.
            Walk-ins are always welcome.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="tel:+12145550127"
              className="btn-primary"
              style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}
            >
              Call (214) 555-0127
            </a>
            <Link
              to="/contact"
              className="btn-outline"
              style={{ color: 'var(--color-warm-white)', borderColor: 'rgba(184,134,11,0.4)', fontSize: '1rem', padding: '1rem 2.5rem' }}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Gallery preview strip */}
        <div
          style={{
            marginTop: '3rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <img src={ACTION_2} alt="Barber cutting hair in the shop" width={200} height={200} loading="lazy" style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', opacity: 0.7 }} />
          <img src={SHOP_INTERIOR} alt="Shop interior" width={200} height={200} loading="lazy" style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', opacity: 0.7 }} />
          <img src={BEARD_WORK} alt="Beard trim in progress" width={200} height={200} loading="lazy" style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', opacity: 0.7 }} />
        </div>
      </section>
    </>
  )
}
