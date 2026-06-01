import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Brownie's Barber Shop</title>
        <meta name="description" content="This page does not exist. Head back to Brownie's Barber Shop." />
      </Helmet>

      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 1.5rem',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(5rem, 10vw, 10rem)',
            fontWeight: 900,
            color: 'var(--color-brass)',
            lineHeight: 1,
            marginBottom: '1rem',
            opacity: 0.3,
          }}
        >
          404
        </p>
        <h1 style={{ fontSize: 'var(--text-h2)', marginBottom: '1rem' }}>
          Wrong Chair
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '400px' }}>
          This page does not exist. Let us get you back to the shop.
        </p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </>
  )
}
