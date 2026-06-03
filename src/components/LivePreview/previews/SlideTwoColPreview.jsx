import './SlidePreview.css';

export default function SlideTwoColPreview() {
  return (
    <div className="pslide pslide--twocol">
      <div className="pslide-twocol-header">
        <div className="pslide-twocol-title-bar" />
        <div className="pslide-twocol-title-bar pslide-twocol-title-bar--short" />
      </div>
      <div className="pslide-twocol-body">
        {/* Left column */}
        <div className="pslide-col pslide-col--left">
          <div className="pslide-col-label">Before</div>
          {[90, 75, 82, 68].map((w, i) => (
            <div key={i} className="pslide-col-row">
              <div className="pslide-col-bullet pslide-col-bullet--left" />
              <div className="pslide-col-line" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
        {/* Divider */}
        <div className="pslide-col-divider" />
        {/* Right column */}
        <div className="pslide-col pslide-col--right">
          <div className="pslide-col-label pslide-col-label--right">After</div>
          {[88, 92, 78, 95].map((w, i) => (
            <div key={i} className="pslide-col-row">
              <div className="pslide-col-bullet pslide-col-bullet--right" />
              <div className="pslide-col-line" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
