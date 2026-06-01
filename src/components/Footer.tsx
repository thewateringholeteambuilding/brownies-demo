import { Link } from 'react-router-dom'

const serviceLinks = [
  { label: 'Classic Cuts', href: '/services#classic-cuts' },
  { label: 'Precision Fades', href: '/services#precision-fades' },
  { label: 'Beard Work', href: '/services#beard-work' },
  { label: 'Hot Towel Shaves', href: '/services#hot-towel-shaves' },
  { label: 'Lineups', href: '/services#lineups' },
  { label: 'Kids Cuts', href: '/services#kids-cuts' },
]

const legalLinks = [
  { label: 'Privacy & Terms', href: '/legal' },
]

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--color-footer-bg)',
        color: 'var(--color-footer-text)',
        borderTop: '2px solid var(--color-brass)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'clamp(2.5rem, 4vw, 4rem) 1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
        }}
      >
        {/* Brand */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              fontSize: '1.5rem',
              color: 'var(--color-footer-heading)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: '1rem',
            }}
          >
            Brownie's
          </p>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--color-stone)', marginBottom: '1rem' }}>
            Cuts. Fades. Community.
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            4317 Lemmon Ave A<br />
            Dallas, TX 75219
          </p>
        </div>

        {/* Services */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-brass-light)',
              marginBottom: '1rem',
            }}
          >
            Services
          </p>
          {serviceLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--color-stone)',
                padding: '0.3rem 0',
                transition: 'color var(--duration-fast)',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Pages */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-brass-light)',
              marginBottom: '1rem',
            }}
          >
            Pages
          </p>
          <Link to="/" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-stone)', padding: '0.3rem 0' }}>Home</Link>
          <Link to="/services" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-stone)', padding: '0.3rem 0' }}>Services</Link>
          <Link to="/gallery" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-stone)', padding: '0.3rem 0' }}>Gallery</Link>
          <Link to="/about" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-stone)', padding: '0.3rem 0' }}>About</Link>
          <Link to="/contact" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-stone)', padding: '0.3rem 0' }}>Contact</Link>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', padding: '0.3rem 0' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-brass-light)',
              marginBottom: '1rem',
            }}
          >
            Contact
          </p>
          <a href="tel:+12145550127" style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-warm-white)', marginBottom: '0.75rem' }}>
            (214) 555-0127
          </a>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-stone)', lineHeight: 1.5 }}>
            Tue - Fri: 9 AM - 7 PM<br />
            Sat: 9 AM - 5 PM<br />
            Sun - Mon: Closed
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(184, 134, 11, 0.15)',
          padding: '1.25rem 1.5rem',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
        }}
      >
        &copy; {new Date().getFullYear()} Brownie's. All rights reserved.
      </div>
    </footer>
  )
}
