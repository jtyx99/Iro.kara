import './SlidePreview.css';

const MILESTONES = [
  { year: 'Q1', label: 'Discovery', sub: 'Research & analysis' },
  { year: 'Q2', label: 'Design',    sub: 'Prototype & test'   },
  { year: 'Q3', label: 'Build',     sub: 'Engineering sprint' },
  { year: 'Q4', label: 'Launch',    sub: 'Go to market'       },
];

export default function SlideTimelinePreview() {
  return (
    <div className="pslide pslide--timeline">
      <div className="pslide-tl-header">
        <div className="pslide-tl-title">Project Roadmap</div>
        <div className="pslide-tl-sub">2025</div>
      </div>
      <div className="pslide-tl-track">
        <div className="pslide-tl-line" />
        {MILESTONES.map((m, i) => (
          <div key={m.year} className="pslide-tl-milestone">
            <div className={`pslide-tl-dot ${i === 1 ? 'pslide-tl-dot--active' : ''}`} />
            <div className="pslide-tl-year">{m.year}</div>
            <div className="pslide-tl-label">{m.label}</div>
            <div className="pslide-tl-mlabel">{m.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
