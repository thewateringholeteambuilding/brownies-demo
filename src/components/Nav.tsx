import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--color-iron)',
        borderBottom: '1px solid rgba(184, 134, 11, 0.2)',
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 900,
            fontSize: '1.25rem',
            color: 'var(--color-warm-white)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          Brownie's
        </Link>

        {/* Desktop links */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color:
                  location.pathname === link.path
                    ? 'var(--color-brass-light)'
                    : 'var(--color-stone)',
                transition: 'color var(--duration-fast)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a href="tel:+12145550127" className="btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.8rem' }}>
            (214) 555-0127
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-warm-white)',
            cursor: 'pointer',
            padding: '0.5rem',
          }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'var(--color-iron-mid)',
            borderTop: '1px solid rgba(184, 134, 11, 0.15)',
            padding: '1.5rem',
          }}
          className="md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '0.75rem 0',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color:
                  location.pathname === link.path
                    ? 'var(--color-brass-light)'
                    : 'var(--color-stone)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+12145550127"
            onClick={() => setMenuOpen(false)}
            className="btn-primary"
            style={{ marginTop: '1rem', display: 'inline-flex', padding: '0.7rem 1.5rem' }}
          >
            (214) 555-0127
          </a>
        </div>
      )}
    </header>
  )
}
