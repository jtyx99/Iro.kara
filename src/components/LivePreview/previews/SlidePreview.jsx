import './SlidePreview.css';

export default function SlidePreview() {
  return (
    <div className="slide-stack">
      {/* Title slide */}
      <div className="pslide pslide--title">
        <div className="pslide-shape pslide-shape--circle" />
        <div className="pslide-shape pslide-shape--dot" />
        <div className="pslide-eyebrow">2025 Strategy</div>
        <div className="pslide-title">Design Thinking<br />Workshop</div>
        <div className="pslide-subtitle">
          A collaborative session to explore ideas and build together.
        </div>
        <div className="pslide-footer">
          <div className="pslide-footer-logo" />
          <div className="pslide-dots">
            <div className="pslide-dot pslide-dot--active" />
            <div className="pslide-dot" />
            <div className="pslide-dot" />
          </div>
        </div>
      </div>

      {/* Content slide */}
      <div className="pslide pslide--content">
        <div className="pslide-content-header">Key Findings</div>
        <div className="pslide-content-grid">
          {[80, 75, 70, 85].map((w, i) => (
            <div key={i} className="pslide-point">
              <div className="pslide-bullet" />
              <div className="pslide-lines">
                <div className="pslide-line" style={{ width: `${w}%` }} />
                <div className="pslide-line pslide-line--short" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
