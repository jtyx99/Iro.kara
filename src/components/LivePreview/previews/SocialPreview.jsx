import './SocialPreview.css';

export default function SocialPreview() {
  return (
    <div className="psocial">
      {/* Square post */}
      <div className="psocial-post">
        <div className="psocial-grad" />
        <div className="psocial-decor-ring" />
        <div className="psocial-decor-dot" />
        <div className="psocial-content">
          <div className="psocial-tag">New Drop</div>
          <div className="psocial-headline">Bold Ideas<br />Start Here.</div>
          <div className="psocial-cta">Explore Now →</div>
        </div>
      </div>

      {/* Banner ad */}
      <div className="psocial-banner">
        <div className="psocial-banner-thumb" />
        <div className="psocial-banner-text">
          <div className="psocial-banner-title">Limited offer — 20% off</div>
          <div className="psocial-banner-sub">Ends Friday · Use code LAUNCH</div>
        </div>
        <div className="psocial-banner-btn">Claim</div>
      </div>
    </div>
  );
}
