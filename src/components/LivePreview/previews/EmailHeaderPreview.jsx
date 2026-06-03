import './SocialPreview.css';

export default function EmailHeaderPreview() {
  return (
    <div className="psocial-email-wrap">
      {/* Top bar */}
      <div className="psocial-email-topbar">
        <div className="psocial-email-topbar-text">View in browser · Unsubscribe</div>
      </div>
      {/* Header */}
      <div className="psocial-email-header">
        <div className="psocial-email-logo-row">
          <div className="psocial-email-logo-mark" />
          <div className="psocial-email-logo-text" />
        </div>
      </div>
      {/* Hero */}
      <div className="psocial-email-hero">
        <div className="psocial-email-badge">Monthly Digest · June 2025</div>
        <div className="psocial-email-h1" />
        <div className="psocial-email-h1 psocial-email-h1--short" />
        <div className="psocial-email-body-line" />
        <div className="psocial-email-body-line psocial-email-body-line--mid" />
        <div className="psocial-email-body-line psocial-email-body-line--short" />
        <button className="psocial-email-cta">Read the full story →</button>
      </div>
      {/* Divider */}
      <div className="psocial-email-divider" />
      {/* Footer */}
      <div className="psocial-email-footer">
        <div className="psocial-email-footer-line" />
        <div className="psocial-email-footer-line psocial-email-footer-line--short" />
      </div>
    </div>
  );
}
