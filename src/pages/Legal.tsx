import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy and Terms | Brownie's Barber Shop</title>
        <meta name="description" content="Privacy policy and terms of service for Brownie's Barber Shop website." />
      </Helmet>

      <div style={{ maxWidth: '700px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 5rem) 1.5rem' }}>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginBottom: '2rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 600,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--color-brass)',
          }}
        >
          &larr; Back to Home
        </Link>

        <h1 style={{ fontSize: 'var(--text-h2)', marginBottom: '2rem' }}>Privacy and Terms</h1>

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'var(--text-h3)', marginBottom: '1rem', color: 'var(--color-brass)' }}>Privacy Policy</h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
            Brownie's Barber Shop respects your privacy. When you use our contact form,
            we collect only the information you provide (name, phone, message). This data is
            used solely to respond to your inquiry and is not sold or shared with third parties.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
            This site uses Google Analytics 4 to understand how visitors use the site.
            Analytics data is anonymous and aggregated. You can opt out of analytics
            tracking by declining cookies when prompted.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
            We do not store payment information, health data, or any sensitive personal
            information through this website.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--text-h3)', marginBottom: '1rem', color: 'var(--color-brass)' }}>Terms of Service</h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
            This website is operated by Brownie's Barber Shop. By using this site, you agree
            to these terms. The content on this site is provided for informational purposes.
            Service prices and availability are subject to change.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
            All content, design, and code on this site are the property of Brownie's Barber Shop
            and its developers. Unauthorized reproduction is prohibited.
          </p>
        </section>
      </div>
    </>
  )
}
