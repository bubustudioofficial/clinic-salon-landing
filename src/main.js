import './style.css';

document.querySelector('#app').innerHTML = `
  <main class="page-shell">
    <header class="site-header">
      <a class="brand" href="#home" aria-label="LumaCare home">
        <span class="brand-mark">L</span>
        <span>
          <strong>LumaCare</strong>
          <small>Clinic & Beauty Studio</small>
        </span>
      </a>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>

      <a class="header-cta" href="#contact">Book a visit</a>
    </header>

    <section id="home" class="hero-section">
      <div class="hero-content">
        <p class="eyebrow">Modern clinic & salon landing page demo</p>
        <h1>Clean, calm, and professional website for health and beauty businesses.</h1>
        <p class="hero-text">
          A responsive landing page designed for clinics, salons, spas, pharmacies,
          wellness centers, and service-based businesses that need a clear online presence.
        </p>

        <div class="hero-actions">
          <a class="primary-button" href="#contact">Request appointment</a>
          <a class="secondary-button" href="#services">View services</a>
        </div>

        <div class="trust-row" aria-label="Key business highlights">
          <div>
            <strong>24h</strong>
            <span>Fast first draft</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Mobile responsive</span>
          </div>
          <div>
            <strong>5★</strong>
            <span>Professional look</span>
          </div>
        </div>
      </div>

      <div class="hero-card" aria-label="Appointment card">
        <div class="card-topline">
          <span class="status-dot"></span>
          Available this week
        </div>
        <h2>Book a consultation</h2>
        <p>Elegant appointment section for real clients, salons, and clinics.</p>

        <div class="mini-calendar">
          <span>Mon</span>
          <span class="active">Tue</span>
          <span>Wed</span>
          <span>Thu</span>
        </div>

        <div class="appointment-preview">
          <div>
            <small>Service</small>
            <strong>Skin & wellness consultation</strong>
          </div>
          <div>
            <small>Time</small>
            <strong>14:30</strong>
          </div>
        </div>
      </div>
    </section>

    <section id="services" class="section-block">
      <div class="section-heading">
        <p class="eyebrow">Services</p>
        <h2>Clear sections for business services</h2>
        <p>
          This layout can be adapted for beauty salons, clinics, pharmacies,
          dental offices, wellness studios, and small businesses.
        </p>
      </div>

      <div class="service-grid">
        <article class="service-card">
          <span class="icon-bubble">✦</span>
          <h3>Clinic website</h3>
          <p>Professional structure for medical services, doctors, opening hours, and patient inquiries.</p>
        </article>

        <article class="service-card">
          <span class="icon-bubble">◌</span>
          <h3>Beauty salon</h3>
          <p>Modern landing page for services, prices, gallery, staff, and online contact.</p>
        </article>

        <article class="service-card">
          <span class="icon-bubble">+</span>
          <h3>Contact system</h3>
          <p>Contact form, WhatsApp button, Telegram button, and clear call-to-action sections.</p>
        </article>
      </div>
    </section>

    <section id="about" class="about-section">
      <div class="about-image">
        <div class="image-card">
          <strong>Responsive Design</strong>
          <span>Desktop • Tablet • Mobile</span>
        </div>
      </div>

      <div class="about-content">
        <p class="eyebrow">About the demo</p>
        <h2>Designed to help service businesses receive more inquiries.</h2>
        <p>
          The goal of this demo is to show a clean, trustworthy, mobile-friendly
          website style that can be used for real Upwork projects.
        </p>

        <ul class="check-list">
          <li>Fast loading landing page</li>
          <li>Professional service presentation</li>
          <li>Mobile-first responsive layout</li>
          <li>Easy contact and booking buttons</li>
        </ul>
      </div>
    </section>

    <section id="gallery" class="section-block">
      <div class="section-heading">
        <p class="eyebrow">Gallery</p>
        <h2>Simple visual gallery section</h2>
        <p>Useful for salons, clinics, restaurants, portfolios, and local businesses.</p>
      </div>

      <div class="gallery-grid">
        <div class="gallery-item tall">Treatment Room</div>
        <div class="gallery-item">Reception</div>
        <div class="gallery-item">Service Detail</div>
        <div class="gallery-item wide">Calm Interior</div>
      </div>
    </section>

    <section id="contact" class="contact-section">
      <div class="contact-copy">
        <p class="eyebrow">Contact</p>
        <h2>Ready to adapt this demo for a real business.</h2>
        <p>
          This section can be connected to email, WhatsApp, Telegram, booking tools,
          or WordPress contact forms depending on the client project.
        </p>

        <div class="contact-buttons">
          <a href="#" class="messenger-button">WhatsApp</a>
          <a href="#" class="messenger-button">Telegram</a>
        </div>
      </div>

      <form class="contact-form" id="demoContactForm">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" required />
        </label>

        <label>
          Email
          <input type="email" name="email" placeholder="your@email.com" required />
        </label>

        <label>
          Message
          <textarea name="message" rows="4" placeholder="Tell us what you need"></textarea>
        </label>

        <button type="submit">Send request</button>
        <p class="form-message" id="formMessage" role="status"></p>
      </form>
    </section>

    <footer class="site-footer">
      <p>© 2026 LumaCare Demo. Portfolio landing page example.</p>
      <p>Built for small business, clinic, salon, and service website projects.</p>
    </footer>
  </main>
`;

const form = document.querySelector('#demoContactForm');
const formMessage = document.querySelector('#formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = 'Demo request submitted successfully. This can be connected to a real email or booking system.';
  form.reset();
});
