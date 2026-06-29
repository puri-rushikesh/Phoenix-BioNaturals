import { WhatsAppFab } from './components/WhatsAppFab'

const heroButtonUrl = 'https://wa.me/911234567890?text=Hello%20Phoenix%20BioNaturals%20Team'

const features = [
  {
    title: 'Pure Plant Power',
    description: 'Moringa-based nutrition with no artificial fillers or preservatives.'
  },
  {
    title: 'Science-Inspired Support',
    description: 'Formulations designed for balanced blood sugar, energy, and vitality.'
  },
  {
    title: 'Trusted Natural Care',
    description: 'Premium wellness solutions from responsibly sourced botanicals.'
  }
]

const products = [
  {
    title: 'Moringa Leaf Powder',
    description: 'Organic powder for daily smoothies, tea, and health blends.'
    
  },
  {
    title: 'Moringa Wellness Capsules',
    description: 'Easy daily support for metabolic balance and natural vitality.'
  },
  {
    title: 'Herbal Tea Blend',
    description: 'Calming herbal tea crafted with moringa and adaptive botanicals.'
  },
  {
    title: 'Immune Support Combo',
    description: 'A complete bundle for wellness, energy, and daily resilience.'
  }
]

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <h1>Phoenix BioNaturals</h1>
            <p>Pure by Nature • Powered by Science</p>
          </div>
        </div>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">Natural wellness for modern living</span>
            <h2>The power of <span>moringa</span> for diabetes support</h2>
            <p>
              Phoenix BioNaturals delivers premium moringa-based nutrition to support healthy blood sugar, energy, and everyday balance.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={heroButtonUrl} target="_blank" rel="noreferrer">
                Talk on WhatsApp
              </a>
              <a className="button button-secondary" href="#products">
                Explore Products
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-surface">
              <div className="hero-leaves" />
              <div className="hero-card">
                <p>Nature’s support for healthy glucose levels, vitality and daily wellness.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon" aria-hidden="true">✓</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </section>

        <section id="products" className="products-section">
          <div className="section-header">
            <p className="section-label">Products catalog</p>
            <h3>Designed for daily wellness and metabolic balance.</h3>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.title} className="product-card">
                <div className="product-image" />
                <div className="product-copy">
                  <h4>{product.title}</h4>
                  <p>{product.description}</p>
                  <a href={heroButtonUrl} target="_blank" rel="noreferrer" className="product-link">
                    View Details
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-copy">
            <p className="section-label">Why choose Phoenix?</p>
            <h3>Natural nutrition with trusted science-backed quality.</h3>
            <p>
              We combine the rich heritage of moringa with premium manufacturing standards so every product feels safe, transparent, and effective.
            </p>
            <ul>
              <li>Organic, plant-first ingredients</li>
              <li>Clean formulas without fillers</li>
              <li>Careful support for metabolic health</li>
            </ul>
          </div>
          <div className="about-visual">
            <div className="about-box">
              <span>Trusted</span>
              <p>Formulas crafted for wellness, energy and balance.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-header">
            <p className="section-label">Get in touch</p>
            <h3>Talk to our wellness team on WhatsApp.</h3>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <h4>Message us</h4>
              <p>Need guidance on the right moringa formula? Reach out instantly.</p>
              <a className="button button-primary" href={heroButtonUrl} target="_blank" rel="noreferrer">
                Start WhatsApp Chat
              </a>
            </div>
            <div className="contact-card contact-info">
              <p><strong>Phone</strong></p>
              <p>+91 12345 67890</p>
              <p><strong>Email</strong></p>
              <p>hello@phoenixbionaturals.com</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Phoenix BioNaturals. Pure by Nature • Powered by Science.</p>
      </footer>

      <WhatsAppFab />
    </div>
  )
}
