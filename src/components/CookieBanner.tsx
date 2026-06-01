import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('twh-consent')
    if (!consent) setVisible(true)
  }, [])

  function accept() {
    localStorage.setItem('twh-consent', 'all')
    setVisible(false)
  }

  function necessary() {
    localStorage.setItem('twh-consent', 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div id="cookie-banner">
      <p style={{ fontSize: '0.85rem', maxWidth: '600px', lineHeight: 1.5 }}>
        We use cookies for analytics and site functionality.{' '}
        <Link to="/legal" style={{ textDecoration: 'underline', color: 'var(--color-brass-light)' }}>
          Privacy &amp; Terms
        </Link>
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
        <button
          onClick={necessary}
          style={{
            background: 'transparent',
            color: 'var(--color-stone)',
            border: '1px solid var(--color-stone)',
            padding: '0.5rem 1rem',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          Necessary Only
        </button>
        <button
          onClick={accept}
          style={{
            background: 'var(--color-brass)',
            color: 'var(--color-iron)',
            border: 'none',
            padding: '0.5rem 1rem',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          Accept All
        </button>
      </div>
    </div>
  )
}
