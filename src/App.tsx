import './App.css'

function App() {
  return (
    <main className="mv-app" id="top">
      <header className="mv-header">
        <a className="mv-brand" href="#top">
          <span className="mv-brand-mark">M</span>
          <span className="mv-brand-name">MAVORIQ</span>
        </a>

        <nav className="mv-nav">
          <a href="#marketplace">Explore</a>
          <a href="#digital-projects">Digital Projects</a>
          <a href="#services">Services</a>
          <a href="#bookings">Bookings</a>
        </nav>

        <div className="mv-header-actions">
          <select className="mv-country" defaultValue="Worldwide" aria-label="Select marketplace">
            <option value="Worldwide">◎ Worldwide</option>
            <option value="Pakistan">Pakistan</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="UAE">United Arab Emirates</option>
            <option value="Canada">Canada</option>
          </select>

          <a className="mv-login" href="#join">Sign in</a>
          <a className="mv-join" href="#join">Join MAVORIQ <span>↗</span></a>
        </div>
      </header>

      <section className="mv-hero">
        <div className="mv-hero-content">
          <div className="mv-eyebrow">
            <span className="mv-eyebrow-dot"></span>
            A WORLDWIDE MARKETPLACE
          </div>

          <h1>
            Your next big
            <br />
            opportunity
            <br />
            <span>starts here.</span>
          </h1>

          <p className="mv-hero-description">
            Discover digital projects, connect with talented people
            and find services worth exploring — all in one place.
          </p>

          <div className="mv-hero-buttons">
            <a className="mv-primary-button" href="#marketplace">
              Explore marketplace <span>↗</span>
            </a>
            <a className="mv-secondary-button" href="#join">
              Discover MAVORIQ
            </a>
          </div>

          <div className="mv-hero-note">
            <span className="mv-note-icon">✦</span>
            One world. Many opportunities.
          </div>
        </div>

        <div className="mv-hero-visual">
          <div className="mv-visual-glow"></div>

          <div className="mv-preview-top">
            <div>
              <span className="mv-preview-label">THE MAVORIQ EXPERIENCE</span>
              <h3>Explore what's possible.</h3>
            </div>
            <span className="mv-preview-icon">✳</span>
          </div>

          <div className="mv-preview-card mv-preview-project">
            <div className="mv-project-art">
              <span className="mv-art-circle"></span>
              <span className="mv-art-square"></span>
              <span className="mv-art-line"></span>
              <span className="mv-art-small-circle"></span>
            </div>
            <div className="mv-preview-info">
              <div>
                <span className="mv-card-category">DIGITAL PROJECTS</span>
                <h4>Ready-made creations</h4>
              </div>
              <span className="mv-card-arrow">↗</span>
            </div>
          </div>

          <div className="mv-preview-bottom">
            <div className="mv-small-preview mv-service-preview">
              <div className="mv-small-icon">✧</div>
              <span className="mv-card-category">FREELANCE SERVICES</span>
              <h4>Work with talent</h4>
              <span className="mv-small-arrow">↗</span>
            </div>

            <div className="mv-small-preview mv-booking-preview">
              <div className="mv-small-icon">▦</div>
              <span className="mv-card-category">ONLINE BOOKINGS</span>
              <h4>Book what you need</h4>
              <span className="mv-small-arrow">↗</span>
            </div>
          </div>

          <div className="mv-floating-tag">
            <span className="mv-floating-dot"></span>
            Opportunities without borders
          </div>
        </div>
      </section>

      <section className="mv-marketplace-section" id="marketplace">
        <div className="mv-section-heading">
          <div>
            <span className="mv-section-label">EXPLORE MAVORIQ</span>
            <h2>One platform.<br /><span>Many possibilities.</span></h2>
          </div>
          <p>
            Find the right opportunity, discover something new
            or bring your own work to the world.
          </p>
        </div>

        <div className="mv-category-grid">
          <article className="mv-category-card mv-category-digital" id="digital-projects">
            <div className="mv-category-top">
              <span className="mv-category-number">01 / DIGITAL MARKETPLACE</span>
              <span className="mv-category-icon">◇</span>
            </div>
            <h3>Digital Projects</h3>
            <p>
              Discover ready-made websites, applications, source code,
              3D models, templates and creative digital products.
            </p>
            <span className="mv-category-link">Explore digital projects <span>↗</span></span>
            <div className="mv-category-decoration mv-decoration-digital">
              <span></span><span></span><span></span>
            </div>
          </article>

          <article className="mv-category-card mv-category-services" id="services">
            <div className="mv-category-top">
              <span className="mv-category-number">02 / FREELANCE MARKETPLACE</span>
              <span className="mv-category-icon">✧</span>
            </div>
            <h3>Freelance Services</h3>
            <p>
              Connect with independent creators and professionals
              offering services and custom project work.
            </p>
            <span className="mv-category-link">Explore services <span>↗</span></span>
            <div className="mv-category-decoration mv-decoration-services">
              <span></span><span></span><span></span>
            </div>
          </article>

          <article className="mv-category-card mv-category-bookings" id="bookings">
            <div className="mv-category-top">
              <span className="mv-category-number">03 / BOOKING MARKETPLACE</span>
              <span className="mv-category-icon">▦</span>
            </div>
            <h3>Online Bookings</h3>
            <p>
              Discover and book available services directly from
              providers. Buyers and sellers coordinate the service.
            </p>
            <span className="mv-category-link">Explore bookings <span>↗</span></span>
            <div className="mv-category-decoration mv-decoration-bookings">
              <span></span><span></span><span></span>
            </div>
          </article>
        </div>
      </section>

      <section className="mv-global-section">
        <div className="mv-global-symbol">◎</div>
        <div>
          <span className="mv-section-label">A WORLD WITHOUT BORDERS</span>
          <h2>Opportunities know<br /><span>no boundaries.</span></h2>
          <p>
            MAVORIQ is being designed for a global community,
            with a marketplace experience shaped around your country.
          </p>
        </div>
        <div className="mv-global-decoration">M</div>
      </section>

      <footer className="mv-footer" id="join">
        <a className="mv-brand" href="#top">
          <span className="mv-brand-mark">M</span>
          <span className="mv-brand-name">MAVORIQ</span>
        </a>
        <p>One world. Many opportunities.</p>
        <span className="mv-footer-copy">© MAVORIQ</span>
      </footer>
    </main>
  )
}

export default App