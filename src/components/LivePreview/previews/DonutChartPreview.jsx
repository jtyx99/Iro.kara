import './DashboardPreview.css';

const SEGMENTS = [
  { label: 'Organic Search', pct: 42, cls: 'pri' },
  { label: 'Paid Ads',       pct: 28, cls: 'sec' },
  { label: 'Referral',       pct: 18, cls: 'acc' },
  { label: 'Direct',         pct: 12, cls: 'muted' },
];

export default function DonutChartPreview() {
  return (
    <div className="pdash-donut-wrap">
      <div className="pdash-donut-title">Traffic Sources</div>
      <div className="pdash-donut-body">
        {/* Donut using conic-gradient */}
        <div className="pdash-donut-ring-wrap">
          <div className="pdash-donut-ring" />
          <div className="pdash-donut-centre">
            <div className="pdash-donut-total">100%</div>
            <div className="pdash-donut-sub">All sources</div>
          </div>
        </div>
        {/* Legend */}
        <div className="pdash-donut-legend">
          {SEGMENTS.map(s => (
            <div key={s.label} className="pdash-donut-row">
              <div className={`pdash-donut-dot pdash-donut-dot--${s.cls}`} />
              <div className="pdash-donut-legend-label">{s.label}</div>
              <div className="pdash-donut-pct">{s.pct}%</div>
              <div className="pdash-donut-bar-track">
                <div className={`pdash-donut-bar-fill pdash-donut-bar-fill--${s.cls}`} style={{ width: `${s.pct * 2.2}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
