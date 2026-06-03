import './SlidePreview.css';

const STATS = [
  { value: '94%',  label: 'Customer satisfaction' },
  { value: '3.2M', label: 'Active users' },
  { value: '$12B', label: 'Market opportunity' },
];

export default function SlideStatsPreview() {
  return (
    <div className="pslide pslide--stats">
      <div className="pslide-stats-eyebrow">Key Metrics — Q4 2025</div>
      <div className="pslide-stats-grid">
        {STATS.map(s => (
          <div key={s.value} className="pslide-stat">
            <div className="pslide-stat-value">{s.value}</div>
            <div className="pslide-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="pslide-stats-bar" />
    </div>
  );
}
