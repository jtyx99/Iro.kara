import './TypographyPreview.css';

export default function TypographyPreview() {
  return (
    <div className="preview-typography">
      <div className="pty-heading1">Design System</div>
      <div className="pty-heading2">Typography Scale</div>
      <hr className="pty-rule" />
      <p className="pty-body">
        Effective typography creates hierarchy and guides readers through content.{' '}
        <span className="pty-highlight">Contrast matters.</span>
      </p>
      <div className="pty-badges">
        <span className="pty-badge">Primary</span>
        <span className="pty-badge pty-badge--secondary">Secondary</span>
        <span className="pty-badge pty-badge--accent">Accent</span>
      </div>
    </div>
  );
}
