import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

// Verified unique photos, all HEAD-checked 200 OK
const galleryPhotos = [
  { src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=85', alt: 'Barber chair near brick wall inside the shop', tag: 'Interior' },
  { src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=85', alt: 'Client seated in barber chair getting a haircut', tag: 'Classic Cut' },
  { src: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=700&q=85', alt: 'Barber trimming beard with precision clippers', tag: 'Beard Work' },
  { src: 'https://images.unsplash.com/photo-1675599193990-33d71150902b?auto=format&fit=crop&w=700&q=85', alt: 'Barber shop interior with brick walls and wooden floors', tag: 'The Shop' },
  { src: 'https://images.unsplash.com/photo-1533808232502-bee53575c3af?auto=format&fit=crop&w=700&q=85', alt: 'Straight razor hot towel shave in progress', tag: 'Hot Towel Shave' },
  { src: 'https://images.unsplash.com/photo-1735150949874-ec9c9c82b2c4?auto=format&fit=crop&w=700&q=85', alt: 'Client getting a fade haircut at the barber shop', tag: 'Fade' },
  { src: 'https://images.unsplash.com/photo-1733995471058-3d6ff2013de3?auto=format&fit=crop&w=700&q=85', alt: 'Barber giving a precision haircut', tag: 'Precision Cut' },
  { src: 'https://images.unsplash.com/photo-1524230616393-d6229fcd2eff?auto=format&fit=crop&w=700&q=85', alt: 'Straight razor and shaving brush on counter', tag: 'Tools' },
  { src: 'https://images.unsplash.com/photo-1621645582931-d1d3e6564943?auto=format&fit=crop&w=700&q=85', alt: 'Chrome and leather barber chair detail', tag: 'The Chair' },
  { src: 'https://images.unsplash.com/photo-1672257493626-038f96997ade?auto=format&fit=crop&w=700&q=85', alt: 'Barber shop with brick wall and row of chairs', tag: 'Interior' },
  { src: 'https://images.unsplash.com/photo-1536520002442-39764a41e987?auto=format&fit=crop&w=700&q=85', alt: 'Salon interior with warm pendant lighting', tag: 'Atmosphere' },
  { src: 'https://images.unsplash.com/photo-1630827020718-3433092696e7?auto=format&fit=crop&w=700&q=85', alt: 'Well-groomed beard close-up', tag: 'Beard Shape' },
]

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | Brownie's Barber Shop, Dallas TX</title>
        <meta name="description" content="Inside Brownie's Barber Shop on Lemmon Ave. See the shop, the work, and the atmosphere." />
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
          <span className="section-kicker" style={{ marginBottom: '1rem', display: 'block' }}>The work</span>
          <h1 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-warm-white)', marginBottom: '1rem' }}>
            The Shop. The Cuts. The Chair.
          </h1>
          <p style={{ color: 'var(--color-stone)', lineHeight: 1.6 }}>
            12 photos. No filters, no staging.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: 'var(--space-section) 1.5rem', width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {galleryPhotos.map((photo) => (
            <figure key={photo.src} style={{ margin: 0, position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-sm)' }}>
              <img
                src={photo.src}
                alt={photo.alt}
                width={700}
                height={700}
                loading="lazy"
                style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  objectFit: 'cover',
                  transition: 'transform var(--duration-normal) var(--ease-out)',
                }}
                onMouseEnter={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1.03)' }}
                onMouseLeave={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
              />
              <figcaption
                style={{
                  position: 'absolute',
                  bottom: '0.75rem',
                  left: '0.75rem',
                  background: 'rgba(28, 25, 23, 0.85)',
                  color: 'var(--color-brass-light)',
                  fontFamily: 'var(--font-accent)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '0.3rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {photo.tag}
              </figcaption>
            </figure>
          ))}
        </div>

        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <Link to="/contact" className="btn-primary">Book a Visit</Link>
        </div>
      </section>
    </>
  )
}
