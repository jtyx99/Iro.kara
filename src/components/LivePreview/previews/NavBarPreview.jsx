import './NavBarPreview.css';

export default function NavBarPreview() {
  return (
    <div className="nb-wrap">
      {/* Nav bar */}
      <nav className="nb-nav">
        <div className="nb-logo">
          <div className="nb-logo-mark" />
          <div className="nb-logo-text" />
        </div>
        <div className="nb-links">
          {['Home', 'Products', 'Pricing', 'About'].map((label, i) => (
            <span key={label} className={`nb-link ${i === 0 ? 'nb-link--active' : ''}`}>
              {label}
            </span>
          ))}
        </div>
        <button className="nb-cta">Get Started</button>
      </nav>

      {/* Hero section */}
      <div className="nb-hero">
        <div className="nb-hero-body">
          <div className="nb-eyebrow">New in 2025</div>
          <div className="nb-h1" />
          <div className="nb-h1 nb-h1--short" />
          <div className="nb-sub" />
          <div className="nb-sub nb-sub--mid" />
          <div className="nb-sub nb-sub--short" />
          <div className="nb-actions">
            <button className="nb-btn nb-btn--primary">Get Started</button>
            <button className="nb-btn nb-btn--ghost">Learn More →</button>
          </div>
        </div>
        <div className="nb-hero-visual">
          <div className="nb-hero-card">
            <div className="nb-hero-card-bar nb-hero-card-bar--wide" />
            <div className="nb-hero-card-bar" />
            <div className="nb-hero-card-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
