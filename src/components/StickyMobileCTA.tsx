import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'

export default function StickyMobileCTA() {
  const [show, setShow] = useState(false)
  const location = useLocation()

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 600)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (location.pathname === '/contact') return null
  if (!show) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'var(--color-iron)',
        borderTop: '2px solid var(--color-brass)',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '0.75rem',
        zIndex: 900,
      }}
      className="md:hidden"
    >
      <a
        href="tel:+12145550127"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'var(--color-brass)',
          color: 'var(--color-iron)',
          padding: '0.65rem 1.5rem',
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        <Phone size={16} /> Call Now
      </a>
    </div>
  )
}
