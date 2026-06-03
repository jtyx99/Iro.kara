import './SocialPreview.css';

export default function ProductLaunchPreview() {
  return (
    <div className="psocial-launch-wrap">
      {/* Left: product visual */}
      <div className="psocial-launch-visual">
        <div className="psocial-launch-shape psocial-launch-shape--circle" />
        <div className="psocial-launch-shape psocial-launch-shape--ring" />
        <div className="psocial-launch-mockup" />
      </div>
      {/* Right: copy */}
      <div className="psocial-launch-copy">
        <div className="psocial-launch-badge">✦ Now Available</div>
        <div className="psocial-launch-name">Iro.kara</div>
        <div className="psocial-launch-tagline">Colour palettes for design thinkers.</div>
        <div className="psocial-launch-price">
          <span className="psocial-launch-price-val">Free</span>
          <span className="psocial-launch-price-sub"> to get started</span>
        </div>
        <div className="psocial-launch-actions">
          <button className="psocial-launch-btn psocial-launch-btn--primary">Get Started</button>
          <button className="psocial-launch-btn psocial-launch-btn--ghost">See pricing</button>
        </div>
      </div>
    </div>
  );
}
